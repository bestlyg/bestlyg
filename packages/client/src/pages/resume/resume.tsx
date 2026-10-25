import { ResumeGenerator } from 'md2resume';
import { Button, Radio, Space, Modal, Input } from 'antd';
import ResizeObserver from 'rc-resize-observer';
import { useEffect, useRef, useState, useLayoutEffect } from 'react';
import templateStyles from './template.module.less';
import resumeStyles from './resume.module.less';
import clsx from 'clsx';
import { useControllableValue, useRequest, useToggle, useDebounceFn } from 'ahooks';
import {
    ResumePageType,
    heightA4,
    renderToMultiPage,
    renderToSinglePage,
    resumePageTypeOptions,
    widthA4,
    paddingA4,
    downloadPDFSinglePage,
    downloadPDFMultiPage,
    a4SizeInPixels,
} from './utils';
import { staticGetStaticFile } from '@bestlyg/client-shared';

export interface ResumeProps {
    resumeSource?: string;
    defaultResumeSource?: string;
    onResumeSourceChange?: (v: string) => void;
}
async function fetchResume() {
    return staticGetStaticFile({ p: 'resume.md', r: true });
}

export default function Resume() {
    const { data } = useRequest(fetchResume);
    const [editorVisible, editorVisbileActions] = useToggle(false);
    const [resumePageType, setResumePageType] = useState(ResumePageType.MultiPage);
    const [resumeSource, onResumeSourceChange] = useControllableValue(
        {
            resumeSource: data ?? '',
        },
        {
            defaultValuePropName: 'defaultResumeSource',
            valuePropName: 'resumeSource',
            trigger: 'onResumeSourceChange',
        },
    );
    const resumeGeneratorRef = useRef<ResumeGenerator>({} as any as ResumeGenerator);
    const [templateStyle, setTemplateStyle] = useState('');
    const resumeRef = useRef<HTMLDivElement>({} as HTMLDivElement);
    const [html, setHTML] = useState('');
    const [size, setSize] = useState<ReturnType<typeof a4SizeInPixels>>({
        width: widthA4,
        height: heightA4,
    });
    useEffect(() => {
        async function run() {
            const resumeGenerator = (resumeGeneratorRef.current = new ResumeGenerator());
            await resumeGenerator.registerTemplate('resume-template1', () => {
                setTemplateStyle('resume-template1');
                return Promise.resolve();
            });
            await resumeGenerator.loadTemplate('resume-template1');
            const html = await resumeGenerator.renderToHTML(resumeSource);
            // setHTML(`<li>aaa<code>bbb</code></li>`);
            setHTML(html);
        }
        void run();
    }, [resumeSource]);
    const { run: renderToPage } = useDebounceFn(
        () => {
            if (!resumeRef.current) return;
            if (resumePageType === ResumePageType.SinglePage) {
                resumeRef.current.innerHTML = html;
                renderToSinglePage({
                    container: resumeRef.current,
                    html,
                });
            } else if (resumePageType === ResumePageType.MultiPage) {
                renderToMultiPage({
                    container: resumeRef.current,
                    html,
                    getPageHeight: (count) =>
                        count === 1 ? size.height - paddingA4 : size.height - 2 * paddingA4,
                });
            }
        },
        { wait: 300 },
    );
    useLayoutEffect(() => {
        renderToPage();
    }, [renderToPage, resumePageType, html, size]);
    const [downloadPDF, setDownloadPDF] = useState(false);
    return (
        <>
            <ResizeObserver
                onResize={() => {
                    const nextSize = a4SizeInPixels();
                    setSize((previous) =>
                        previous.width === nextSize.width && previous.height === nextSize.height
                            ? previous
                            : nextSize,
                    );
                    renderToPage();
                }}
            >
                <div
                    className={clsx(resumeStyles['resume-container'])}
                    style={{
                        ...({
                            '--resume-page-width': size.width + 'px',
                            '--resume-page-height': size.height + 'px',
                            '--resume-page-padding': paddingA4 + 'px',
                        } as any),
                    }}
                >
                    <div className={clsx(resumeStyles['resume-toolkits'])}>
                        <div className={clsx(resumeStyles['resume-toolkits—inner'])}>
                            <Space>
                                <Radio.Group
                                    options={resumePageTypeOptions}
                                    onChange={(e) => {
                                        const type = e.target.value as ResumePageType;
                                        setResumePageType(type);
                                    }}
                                    optionType="button"
                                    value={resumePageType}
                                />
                                <Button
                                    loading={downloadPDF}
                                    onClick={() => {
                                        setDownloadPDF(true);
                                        void Promise.resolve()
                                            .then(() =>
                                                resumePageType === ResumePageType.SinglePage
                                                    ? downloadPDFSinglePage(resumeRef.current)
                                                    : downloadPDFMultiPage(resumeRef.current),
                                            )
                                            .finally(() => {
                                                setDownloadPDF(false);
                                            });
                                    }}
                                >
                                    下载PDF
                                </Button>
                                {/* <Button onClick={editorVisbileActions.setRight}>
                  打开编辑器
                </Button> */}
                            </Space>
                        </div>
                    </div>
                    <div
                        className={clsx(resumeStyles['resume'], templateStyles[templateStyle])}
                        ref={resumeRef}
                    />
                </div>
            </ResizeObserver>
            <Modal
                height={800}
                width={800}
                title={'编辑Markdown'}
                open={editorVisible}
                //  closable={editorVisbileActions.setLeft}
                onCancel={editorVisbileActions.setLeft}
                onOk={editorVisbileActions.setLeft}
            >
                <Input.TextArea
                    rows={10}
                    value={resumeSource}
                    onChange={(e) => {
                        onResumeSourceChange(e.target.value);
                    }}
                />
            </Modal>
        </>
    );
}
