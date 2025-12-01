import React from "react";

export const MarkdownViewer = ({ content, className = "" }) => {
    // Simple markdown parser for common patterns
    const parseMarkdown = (text) => {
        if (!text) return "";

        let html = text;

        // Headers
        html = html.replace(/^### (.*$)/gim, '<h3 class="text-base font-semibold mt-4 mb-2">$1</h3>');
        html = html.replace(/^## (.*$)/gim, '<h2 class="text-lg font-semibold mt-5 mb-3">$1</h2>');
        html = html.replace(/^# (.*$)/gim, '<h1 class="text-xl font-bold mt-6 mb-4">$1</h1>');

        // Bold
        html = html.replace(/\*\*(.*?)\*\*/gim, '<strong class="font-semibold">$1</strong>');

        // Italic
        html = html.replace(/\*(.*?)\*/gim, '<em class="italic">$1</em>');

        // Lists
        html = html.replace(/^\* (.*$)/gim, '<li class="ml-4">$1</li>');
        html = html.replace(/^- (.*$)/gim, '<li class="ml-4">$1</li>');

        // Wrap consecutive list items
        html = html.replace(/(<li class="ml-4">.*<\/li>\n?)+/g, (match) => {
            return `<ul class="list-disc ml-4 space-y-1 mb-3">${match}</ul>`;
        });

        // Line breaks
        html = html.replace(/\n\n/g, '<br/><br/>');
        html = html.replace(/\n/g, '<br/>');

        return html;
    };

    return (
        <div
            className={`markdown-viewer text-sm leading-relaxed ${className}`}
            dangerouslySetInnerHTML={{ __html: parseMarkdown(content) }}
        />
    );
};
