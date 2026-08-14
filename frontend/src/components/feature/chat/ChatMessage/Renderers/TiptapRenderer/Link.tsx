import TiptapLink from '@tiptap/extension-link';
import { mergeAttributes } from "@tiptap/react";
import { isOutOfScopeHref } from '@/utils/openOutOfScopeLinks';

export const CustomLink = TiptapLink.extend({
    renderHTML({ HTMLAttributes }) {
        const attrs: Record<string, string> = {
            class: 'rt-Text rt-reset rt-Link rt-underline-auto break-all',
        }
        if (isOutOfScopeHref(HTMLAttributes.href)) {
            attrs.target = '_blank'
            attrs.rel = 'noopener noreferrer'
        }
        return [
            "a",
            mergeAttributes(HTMLAttributes, attrs),
            0,
        ];
    },
}).configure({
    openOnClick: false,
})