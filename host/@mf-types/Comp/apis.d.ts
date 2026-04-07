
    export type RemoteKeys = 'Comp/Comp';
    type PackageType<T> = T extends 'Comp/Comp' ? typeof import('Comp/Comp') :any;