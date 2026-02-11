import { EffectNode, EffectFn } from "../core/types";
export declare function createConditionNode(condition: () => boolean, effect: EffectFn, once?: boolean): EffectNode;
export declare function createSelectorNode(selector: () => unknown, effect: EffectFn): EffectNode;
