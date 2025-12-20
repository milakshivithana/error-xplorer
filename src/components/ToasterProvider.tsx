"use client";

import { Toaster } from "react-hot-toast";

export default function ToasterProvider() {
    return (
        <Toaster
            position="bottom-right"
            toastOptions={{
                style: {
                    background: '#334155',
                    color: '#fff',
                },
                success: {
                    style: {
                        background: '#10b981',
                    }
                },
                error: {
                    style: {
                        background: '#ef4444',
                    }
                }
            }}
        />
    );
}
