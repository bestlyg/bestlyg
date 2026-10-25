import _ from 'lodash';
import { dynamicIconImports, DynamicIcon } from 'lucide-react/dynamic';
import React from 'react';

export function RandomIcon(props: Partial<Parameters<typeof DynamicIcon>[0]>) {
    const [name] = React.useState(
        () => _.sample(Object.keys(dynamicIconImports)) as keyof typeof dynamicIconImports,
    );
    return <DynamicIcon name={name} {...props} />;
}
