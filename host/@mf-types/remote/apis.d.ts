
    export type RemoteKeys = 'remote/Comp';
    type PackageType<T> = T extends 'remote/Comp' ? typeof import('remote/Comp') :any;