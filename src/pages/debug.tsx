import { useEffect, useState } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import PageMotion from "@/components/motionDivPresets";
import {
  getAppStateStoreContent,
  getAppStateStoreLocation,
  useAppState,
} from "@/AppState";
import { Button } from "@/components/ui/button";

import { HugeiconsIcon } from "@hugeicons/react";
import { Copy01Icon } from "@hugeicons/core-free-icons";

import { toast } from "sonner"

type WindowSize = {
  width: number;
  height: number;
};

type StoreFileDetails = {
  location: string;
  content: string;
};

const DebugPage = () => {
  const fileLoadStatus = useAppState((state) => state.fileLoadStatus);
  const fileLoadFinishedAt = useAppState((state) => state.fileLoadFinishedAt);
  const [windowSize, setWindowSize] = useState<WindowSize | null>(null);
  const [storeFileDetails, setStoreFileDetails] =
    useState<StoreFileDetails | null>(null);
  const [storeFileError, setStoreFileError] = useState<string | null>(null);

  useEffect(() => {
    const appWindow = getCurrentWindow();
    let isMounted = true;
    let unlisten: (() => void) | undefined;

    const syncSize = async () => {
      const size = await appWindow.innerSize();

      if (isMounted) {
        setWindowSize({ width: size.width, height: size.height });
      }
    };

    void syncSize();

    void appWindow.onResized(({ payload }) => {
      setWindowSize({ width: payload.width, height: payload.height });
    }).then((listener) => {
      unlisten = listener;
    });

    return () => {
      isMounted = false;
      unlisten?.();
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadStoreFileDetails = async () => {
      try {
        const [location, content] = await Promise.all([
          getAppStateStoreLocation(),
          getAppStateStoreContent(),
        ]);

        if (isMounted) {
          setStoreFileDetails({ location, content });
          setStoreFileError(null);
        }
      } catch (error) {
        if (isMounted) {
          setStoreFileError(error instanceof Error ? error.message : String(error));
        }
      }
    };

    void loadStoreFileDetails();

    return () => {
      isMounted = false;
    };
  }, [fileLoadFinishedAt]);

  const fileLoadText =
    fileLoadStatus === "pending"
      ? "Loading"
      : `${fileLoadStatus === "loaded" ? "Yes" : "Failed"} @ ${fileLoadFinishedAt ?? "unknown"
      }`;

  const copyButtonClickHandler = () => {
    if (storeFileDetails?.location) {
      navigator.clipboard.writeText(storeFileDetails.location);
    }
    toast.success("Location copied to clipboard", { position: "bottom-right" });
  }

  return (
    <PageMotion className="p-4 space-y-4">
      <dl className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-2 text-sm">
        <dt className="text-muted-foreground">File loaded</dt>
        <dd>{fileLoadText}</dd>

        <dt className="text-muted-foreground">Window width</dt>
        <dd>{windowSize?.width ?? "Loading"}</dd>

        <dt className="text-muted-foreground">Window height</dt>
        <dd>{windowSize?.height ?? "Loading"}</dd>
      </dl>

      <details className="rounded-md border bg-card text-card-foreground">
        <summary className="cursor-pointer px-3 py-2 text-sm font-medium">
          <span className="font-mono bg-muted px-2 py-1 rounded">Store</span> file details
        </summary>

        <div className="space-y-3 border-t px-3 py-3 text-sm">
          <div>
            <div className="text-muted-foreground">Location</div>
            <div className="break-all font-mono select-text!">
              {storeFileDetails?.location ?? "Loading"}
              <Button variant="outline" size="icon-sm" className="ml-2 rounded-full" onClick={copyButtonClickHandler}>
                <HugeiconsIcon icon={Copy01Icon} size={16} />
              </Button>
            </div>
          </div>

          <div>
            <div className="text-muted-foreground">Content</div>
            {storeFileError ? (
              <pre className="mt-1 max-h-48 overflow-auto rounded bg-muted p-2 text-xs text-destructive">
                {storeFileError}
              </pre>
            ) : (
              <pre className="mt-1 max-h-48 overflow-auto rounded bg-muted p-2 text-xs">
                {storeFileDetails?.content || "Loading"}
              </pre>
            )}
          </div>
        </div>
      </details>
    </PageMotion>
  );
};

export default DebugPage;
