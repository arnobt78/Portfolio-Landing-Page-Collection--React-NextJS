import React from "react";
import {Dialog, DialogContent, DialogTitle} from "@/components/ui/dialog";

interface ImageLightboxProps {
    src: string;
    alt: string;
    isOpen: boolean;
    onClose: () => void;
    restoreFocus: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
                                                                src,
                                                                alt,
                                                                isOpen,
                                                                onClose,
                                                                restoreFocus,
                                                            }) => {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent aria-describedby={undefined} onCloseAutoFocus={(event) => { event.preventDefault(); restoreFocus(); }} className="max-w-3xl p-0 border-none bg-transparent shadow-none">
                <DialogTitle className="sr-only">{alt}</DialogTitle>
                <img src={src} alt={alt} className="max-h-[90vh] w-auto mx-auto object-contain rounded-lg"/>
            </DialogContent>
        </Dialog>
    );
};
