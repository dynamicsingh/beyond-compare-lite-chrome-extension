/// <reference types="vite/client" />

// The File System Access *permission* methods (queryPermission/requestPermission)
// are not yet in the standard lib.dom typings, so augment them here.
interface FileSystemHandlePermissionDescriptor {
  mode?: "read" | "readwrite";
}

interface FileSystemHandle {
  queryPermission?(
    descriptor?: FileSystemHandlePermissionDescriptor
  ): Promise<PermissionState>;
  requestPermission?(
    descriptor?: FileSystemHandlePermissionDescriptor
  ): Promise<PermissionState>;
}

interface DirectoryPickerOptions {
  id?: string;
  mode?: "read" | "readwrite";
  startIn?: FileSystemHandle | string;
}

interface Window {
  showDirectoryPicker?(
    options?: DirectoryPickerOptions
  ): Promise<FileSystemDirectoryHandle>;
}
