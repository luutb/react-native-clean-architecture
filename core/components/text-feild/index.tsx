import React from 'react';
import BaseTextInput from './text-feild-base';
import FloatingLabelTextInput from './float-label-textfeild';
import { BaseTextInputHandle } from './types';


type Props =
    | ({ type?: 'base' } & React.ComponentProps<typeof BaseTextInput>)
    | ({ type: 'floating' } & React.ComponentProps<typeof FloatingLabelTextInput>);

const TextField = React.forwardRef<BaseTextInputHandle, Props>(
    ({ type = 'base', ...props }, ref) => {
        if (type === 'floating') {
            return <FloatingLabelTextInput ref={ref as any} {...(props as any)} />;
        }
        return <BaseTextInput ref={ref as any} {...(props as any)} />;
    }
);

export default TextField;
