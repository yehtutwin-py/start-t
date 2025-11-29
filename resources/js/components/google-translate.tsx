import { useEffect } from 'react';
import { Globe } from 'lucide-react';

declare global {
    interface Window {
        google: {
            translate: {
                TranslateElement: {
                    new (
                        options: {
                            pageLanguage: string;
                            includedLanguages?: string;
                            layout?: number;
                            autoDisplay?: boolean;
                        },
                        elementId: string
                    ): void;
                    InlineLayout: {
                        SIMPLE: number;
                    };
                };
            };
        };
        googleTranslateElementInit: () => void;
    }
}

export function GoogleTranslate() {
    useEffect(() => {
        // Only initialize once
        if (document.getElementById('google-translate-script')) {
            return;
        }

        // Define the callback function
        window.googleTranslateElementInit = () => {
            new window.google.translate.TranslateElement(
                {
                    pageLanguage: 'en',
                    includedLanguages: 'en,th,zh-CN,zh-TW,ja,ko,vi,fr,de,es,ru,ar,hi',
                    layout: window.google.translate.TranslateElement.InlineLayout?.SIMPLE,
                    autoDisplay: false,
                },
                'google_translate_element'
            );
        };

        // Add the Google Translate script
        const script = document.createElement('script');
        script.id = 'google-translate-script';
        script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        script.async = true;
        document.body.appendChild(script);

        // Add custom styles to hide Google Translate branding
        const style = document.createElement('style');
        style.id = 'google-translate-styles';
        style.innerHTML = `
            .goog-te-banner-frame { display: none !important; }
            body { top: 0 !important; }
            .goog-te-gadget { font-family: inherit !important; font-size: 14px !important; }
            .goog-te-gadget-simple { 
                background-color: transparent !important; 
                border: none !important; 
                padding: 0 !important;
                font-size: 14px !important;
            }
            .goog-te-gadget-simple .goog-te-menu-value {
                color: inherit !important;
            }
            .goog-te-gadget-simple .goog-te-menu-value span:first-child {
                display: none;
            }
            .goog-te-gadget-simple .goog-te-menu-value span[style] {
                border: none !important;
                color: inherit !important;
            }
            .goog-te-gadget img { display: none !important; }
            .goog-te-menu-frame { box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1) !important; }
            #google_translate_element .goog-te-gadget-simple {
                display: flex;
                align-items: center;
                gap: 4px;
            }
            .VIpgJd-ZVi9od-l4eHX-hSRGPd { display: none !important; }
            .VIpgJd-ZVi9od-ORHb-OEVmcd { display: none !important; }
        `;
        document.head.appendChild(style);

        return () => {
            // Cleanup is intentionally not removing the script 
            // to prevent issues with multiple mounts
        };
    }, []);

    return (
        <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <div id="google_translate_element" className="[&_.goog-te-gadget]:text-sm"></div>
        </div>
    );
}
