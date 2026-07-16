interface Dependencies {
  [key: string]: any;
}

interface Singletons {
  [key: string]: any;
}

export class Container {
  protected dependencies: Dependencies;
  protected singletons: Singletons;

  public constructor(dependencies: any) {
    this.dependencies = dependencies;
    this.singletons = {};
  }

  public dependency(name: string) {
    return this.dependencies[name]();
  }

  public dependencyAsSingleton(name: string) {
    if (!this.singletons[name]) {
      this.singletons[name] = this.dependency(name);
    }
    return this.singletons[name];
  }
}