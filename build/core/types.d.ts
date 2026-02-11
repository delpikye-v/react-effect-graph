export type Cleanup = void | (() => void);
export type EffectFn = (signal: AbortSignal) => Cleanup | Promise<Cleanup>;
export type ConditionType = () => boolean;
export type SelectorType<T = unknown> = () => T;
export type NodeType = "condition" | "selector";
export interface EffectNode {
    id: number;
    type: NodeType;
    condition?: ConditionType;
    selector?: SelectorType;
    effect: EffectFn;
    lastValue: unknown;
    cleanup?: () => void;
    once?: boolean;
    executed?: boolean;
    controller?: AbortController;
}
