import React from 'react'
import { Editor } from '@tinymce/tinymce-react';
import { Controller } from 'react-hook-form';


export default function RTE({ name, control, label, defaultValue = "" }) {
    return (
        <div className='w-full'>
            {label && <label className='inline-block mb-1 pl-1'>{label}</label>}

            <Controller
                name={name || "content"}
                control={control}
                render={({ field: { onChange } }) => (
                    <Editor
                        apiKey='okqxd1qysb31o6azx7ykchpemy64m4ylz8xjkntgqng2xlul'
                        initialValue={defaultValue}
                        init={{
                            initialValue: defaultValue,
                            height: 500,
                            menubar: true,
                            plugins: [
                                // Core editing features
                                'anchor', 'autolink', 'charmap', 'codesample', 'emoticons', 'link', 'lists', 'media', 'searchreplace', 'table', 'visualblocks', 'wordcount',
                                // Premium features
                                'checklist', 'mediaembed', 'casechange', 'formatpainter', 'pageembed', 'a11ychecker', 'tinymcespellchecker', 'permanentpen', 'powerpaste', 'advtable', 'advcode', 'advtemplate', 'tinymceai', 'uploadcare', 'mentions', 'tinycomments', 'tableofcontents', 'footnotes', 'mergetags', 'autocorrect', 'typography', 'inlinecss', 'markdown', 'importword', 'exportword', 'exportpdf'
                            ],
                            toolbar: 'undo redo | tinymceai-chat tinymceai-quickactions tinymceai-review | blocks fontfamily fontsize | bold italic underline strikethrough | link media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
                            tinycomments_mode: 'embedded',
                            tinycomments_author: 'Author name',
                            mergetags_list: [
                                { value: 'First.Name', title: 'First Name' },
                                { value: 'Email', title: 'Email' },
                            ],
                            advtemplate_list: () => new Promise((resolve) => {
                                resolve([
                                    {
                                        id: 'template-1',
                                        title: 'Sample Template',
                                        description: 'A sample template',
                                        content: '<p>This is a sample template content.</p>'
                                    }
                                ]);
                            }),
                            tinymceai_token_provider: async () => {
                                await fetch(`https://demo.api.tiny.cloud/1/okqxd1qysb31o6azx7ykchpemy64m4ylz8xjkntgqng2xlul/auth/random`, { method: "POST", credentials: "include" });
                                return { token: await fetch(`https://demo.api.tiny.cloud/1/okqxd1qysb31o6azx7ykchpemy64m4ylz8xjkntgqng2xlul/jwt/tinymceai`, { credentials: "include" }).then(r => r.text()) };
                            },
                            uploadcare_public_key: 'f3ee4b7dc26f269dc705',
                            content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
                        }}
                        onEditorChange={onChange}
                    />
                )}
            />

        </div>
    )
}
