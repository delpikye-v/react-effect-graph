import { EffectNode, EffectFn } from "../core/types";
export declare function createBuilder(nodes: EffectNode[]): {
    when(condition: () => boolean): {
        once(): any;
        run(effect: EffectFn): any;
    };
    whenChanged(selector: () => unknown): {
        once(): any;
        run(effect: EffectFn): any;
    };
};
