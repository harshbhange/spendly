
import { useEffect } from "react";
import { toast } from "react-toastify";
import { axiosInstance } from "@/lib/axios";

const RETRY_INTERVAL = 5000;

export function useServerHealth() {
    useEffect(() => {
        let timeoutId: ReturnType<typeof setTimeout> | undefined;
        let isActive = true;

        const checkServer = async () => {
            try {
                const response = await axiosInstance.get("/");

                if (!isActive) {

                    return
                };

                if (response.status === 200) {
                    toast.success("Server is up and running!");
                    return;
                }
            } catch {
                toast.error("Server is not up and running!");
                // Server is unavailable. Retry after 5 seconds.
            }

            if (isActive) {
                timeoutId = setTimeout(checkServer, RETRY_INTERVAL);
            }
        };

        void checkServer();

        return () => {
            isActive = false;

            if (timeoutId) {
                clearTimeout(timeoutId);
            }
        };
    }, []);
}
