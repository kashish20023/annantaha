(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    default: null,
    useLinkStatus: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    /**
 * A React component that extends the HTML `<a>` element to provide
 * [prefetching](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#2-prefetching)
 * and client-side navigation. This is the primary way to navigate between routes in Next.js.
 *
 * @remarks
 * - Prefetching is only enabled in production.
 *
 * @see https://nextjs.org/docs/app/api-reference/components/link
 */ default: function() {
        return LinkComponent;
    },
    useLinkStatus: function() {
        return useLinkStatus;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _formaturl = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/format-url.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _usemergedref = __turbopack_context__.r("[project]/node_modules/next/dist/client/use-merged-ref.js [app-client] (ecmascript)");
const _utils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)");
const _addbasepath = __turbopack_context__.r("[project]/node_modules/next/dist/client/add-base-path.js [app-client] (ecmascript)");
const _routerreducertypes = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/router-reducer/router-reducer-types.js [app-client] (ecmascript)");
const _links = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/links.js [app-client] (ecmascript)");
const _islocalurl = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/is-local-url.js [app-client] (ecmascript)");
const _types = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/segment-cache/types.js [app-client] (ecmascript)");
function isModifiedEvent(event) {
    const eventTarget = event.currentTarget;
    const target = eventTarget.getAttribute('target');
    return target && target !== '_self' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || // triggers resource download
    event.nativeEvent && event.nativeEvent.which === 2;
}
function linkClicked(e, href, linkInstanceRef, replace, scroll, onNavigate, transitionTypes, prefetchIntent = 'none') {
    if (typeof window !== 'undefined') {
        const { nodeName } = e.currentTarget;
        // anchors inside an svg have a lowercase nodeName
        const isAnchorNodeName = nodeName.toUpperCase() === 'A';
        if (isAnchorNodeName && isModifiedEvent(e) || e.currentTarget.hasAttribute('download')) {
            // ignore click for browser’s default behavior
            return;
        }
        if (!(0, _islocalurl.isLocalURL)(href)) {
            if (replace) {
                // browser default behavior does not replace the history state
                // so we need to do it manually
                e.preventDefault();
                location.replace(href);
            }
            // ignore click for browser’s default behavior
            return;
        }
        e.preventDefault();
        if (onNavigate) {
            let isDefaultPrevented = false;
            onNavigate({
                preventDefault: ()=>{
                    isDefaultPrevented = true;
                }
            });
            if (isDefaultPrevented) {
                return;
            }
        }
        const { navigate } = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigator.js [app-client] (ecmascript)");
        navigate(href, replace ? 'replace' : 'push', scroll === false ? _routerreducertypes.ScrollBehavior.NoScroll : _routerreducertypes.ScrollBehavior.Default, linkInstanceRef.current, transitionTypes, prefetchIntent);
    }
}
function formatStringOrUrl(urlObjOrString) {
    if (typeof urlObjOrString === 'string') {
        return urlObjOrString;
    }
    return (0, _formaturl.formatUrl)(urlObjOrString);
}
function LinkComponent(props) {
    const [linkStatus, setOptimisticLinkStatus] = (0, _react.useOptimistic)(_links.IDLE_LINK_STATUS);
    let children;
    const linkInstanceRef = (0, _react.useRef)(null);
    const { href: hrefProp, as: asProp, children: childrenProp, prefetch: prefetchProp = null, passHref, replace, shallow, scroll, onClick, onMouseEnter: onMouseEnterProp, onTouchStart: onTouchStartProp, legacyBehavior = false, onNavigate, transitionTypes, ref: forwardedRef, unstable_dynamicOnHover, ...restProps } = props;
    children = childrenProp;
    if (legacyBehavior && (typeof children === 'string' || typeof children === 'number')) {
        children = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            children: children
        });
    }
    const router = _react.default.useContext(_approutercontextsharedruntime.AppRouterContext);
    const prefetchEnabled = prefetchProp !== false;
    // TODO: it makes no sense to assign a stage when prefetching is disabled.
    let prefetchStage;
    switch(prefetchProp){
        case true:
        case 'prefetch':
            prefetchStage = _types.AppStage.Prefetch;
            break;
        case 'navigation':
            prefetchStage = _types.AppStage.Navigation;
            break;
        case false:
        case 'auto':
        case 'shell':
        case null:
        default:
            prefetchStage = _types.AppStage.Shell;
            break;
    }
    if ("TURBOPACK compile-time truthy", 1) {
        function createPropError(args) {
            return new Error(`Failed prop type: The prop \`${args.key}\` expects a ${args.expected} in \`<Link>\`, but got \`${args.actual}\` instead.` + (typeof window !== 'undefined' ? "\nOpen your browser's console to view the Component stack trace." : ''));
        }
        // TypeScript trick for type-guarding:
        const requiredPropsGuard = {
            href: true
        };
        const requiredProps = Object.keys(requiredPropsGuard);
        requiredProps.forEach((key)=>{
            if (key === 'href') {
                if (props[key] == null || typeof props[key] !== 'string' && typeof props[key] !== 'object') {
                    throw createPropError({
                        key,
                        expected: '`string` or `object`',
                        actual: props[key] === null ? 'null' : typeof props[key]
                    });
                }
            } else {
                // TypeScript trick for type-guarding:
                const _ = key;
            }
        });
        // TypeScript trick for type-guarding:
        const optionalPropsGuard = {
            as: true,
            replace: true,
            scroll: true,
            shallow: true,
            passHref: true,
            prefetch: true,
            unstable_dynamicOnHover: true,
            onClick: true,
            onMouseEnter: true,
            onTouchStart: true,
            legacyBehavior: true,
            onNavigate: true,
            transitionTypes: true
        };
        const optionalProps = Object.keys(optionalPropsGuard);
        optionalProps.forEach((key)=>{
            const valType = typeof props[key];
            if (key === 'as') {
                if (props[key] && valType !== 'string' && valType !== 'object') {
                    throw createPropError({
                        key,
                        expected: '`string` or `object`',
                        actual: valType
                    });
                }
            } else if (key === 'onClick' || key === 'onMouseEnter' || key === 'onTouchStart' || key === 'onNavigate') {
                if (props[key] && valType !== 'function') {
                    throw createPropError({
                        key,
                        expected: '`function`',
                        actual: valType
                    });
                }
            } else if (key === 'replace' || key === 'scroll' || key === 'shallow' || key === 'passHref' || key === 'legacyBehavior' || key === 'unstable_dynamicOnHover') {
                if (props[key] != null && valType !== 'boolean') {
                    throw createPropError({
                        key,
                        expected: '`boolean`',
                        actual: valType
                    });
                }
            } else if (key === 'prefetch') {
                if (props[key] != null && valType !== 'boolean' && props[key] !== 'auto' && props[key] !== 'shell' && props[key] !== 'prefetch' && props[key] !== 'navigation') {
                    throw createPropError({
                        key,
                        expected: '`boolean | "auto" | "shell" | "prefetch" | "navigation"`',
                        actual: valType
                    });
                }
            } else if (key === 'transitionTypes') {
                if (props[key] != null && !Array.isArray(props[key])) {
                    throw createPropError({
                        key,
                        expected: '`string[]`',
                        actual: valType
                    });
                }
            } else {
                // TypeScript trick for type-guarding:
                const _ = key;
            }
        });
    }
    const resolvedHref = asProp || hrefProp;
    const formattedHref = formatStringOrUrl(resolvedHref);
    if ("TURBOPACK compile-time truthy", 1) {
        const { warnOnce } = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/warn-once.js [app-client] (ecmascript)");
        if (props.locale) {
            warnOnce('The `locale` prop is not supported in `next/link` while using the `app` router. Read more about app router internalization: https://nextjs.org/docs/app/building-your-application/routing/internationalization');
        }
        if (!asProp) {
            let href;
            if (typeof resolvedHref === 'string') {
                href = resolvedHref;
            } else if (typeof resolvedHref === 'object' && typeof resolvedHref.pathname === 'string') {
                href = resolvedHref.pathname;
            }
            if (href) {
                const hasDynamicSegment = href.split('/').some((segment)=>segment.startsWith('[') && segment.endsWith(']'));
                if (hasDynamicSegment) {
                    throw new Error(`Dynamic href \`${href}\` found in <Link> while using the \`/app\` router, this is not supported. Read more: https://nextjs.org/docs/messages/app-dir-dynamic-href`);
                }
            }
        }
    }
    // This will return the first child, if multiple are provided it will throw an error
    let child;
    if (legacyBehavior) {
        // TODO(as-any): pre-existing cast, not yet reviewed
        // eslint-disable-next-line @next/internal/no-as-any
        if (children?.$$typeof === Symbol.for('react.lazy')) {
            throw new Error(`\`<Link legacyBehavior>\` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's \`<a>\` tag.`);
        }
        if ("TURBOPACK compile-time truthy", 1) {
            if (onClick) {
                console.warn(`"onClick" was passed to <Link> with \`href\` of \`${formattedHref}\` but "legacyBehavior" was set. The legacy behavior requires onClick be set on the child of next/link`);
            }
            if (onMouseEnterProp) {
                console.warn(`"onMouseEnter" was passed to <Link> with \`href\` of \`${formattedHref}\` but "legacyBehavior" was set. The legacy behavior requires onMouseEnter be set on the child of next/link`);
            }
            try {
                child = _react.default.Children.only(children);
            } catch (err) {
                if (!children) {
                    throw new Error(`No children were passed to <Link> with \`href\` of \`${formattedHref}\` but one child is required https://nextjs.org/docs/messages/link-no-children`);
                }
                throw new Error(`Multiple children were passed to <Link> with \`href\` of \`${formattedHref}\` but only one child is supported https://nextjs.org/docs/messages/link-multiple-children` + (typeof window !== 'undefined' ? " \nOpen your browser's console to view the Component stack trace." : ''));
            }
        } else //TURBOPACK unreachable
        ;
    } else {
        if ("TURBOPACK compile-time truthy", 1) {
            // TODO(as-any): pre-existing cast, not yet reviewed
            // eslint-disable-next-line @next/internal/no-as-any
            if (children?.type === 'a') {
                throw new Error('Invalid <Link> with <a> child. Please remove <a> or use <Link legacyBehavior>.\nLearn more: https://nextjs.org/docs/messages/invalid-new-link-with-extra-anchor');
            }
        }
    }
    const childRef = legacyBehavior ? child && typeof child === 'object' && child.ref : forwardedRef;
    // Capture the Owner Stack during render so dev-only warnings emitted later
    // at navigation time can be associated with the JSX that created
    // this <Link>.
    const ownerStack = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : undefined;
    // Use a callback ref to attach an IntersectionObserver to the anchor tag on
    // mount. In the future we will also use this to keep track of all the
    // currently mounted <Link> instances, e.g. so we can re-prefetch them after
    // a revalidation or refresh.
    const observeLinkVisibilityOnMount = _react.default.useCallback({
        "LinkComponent.useCallback[observeLinkVisibilityOnMount]": (element)=>{
            if (router !== null) {
                linkInstanceRef.current = (0, _links.mountLinkInstance)(element, formattedHref, router, prefetchStage, prefetchEnabled, setOptimisticLinkStatus, ownerStack);
            }
            return ({
                "LinkComponent.useCallback[observeLinkVisibilityOnMount]": ()=>{
                    if (linkInstanceRef.current) {
                        (0, _links.unmountLinkForCurrentNavigation)(linkInstanceRef.current);
                        linkInstanceRef.current = null;
                    }
                    (0, _links.unmountPrefetchableInstance)(element);
                }
            })["LinkComponent.useCallback[observeLinkVisibilityOnMount]"];
        }
    }["LinkComponent.useCallback[observeLinkVisibilityOnMount]"], [
        prefetchEnabled,
        formattedHref,
        router,
        prefetchStage,
        setOptimisticLinkStatus,
        ownerStack
    ]);
    const mergedRef = (0, _usemergedref.useMergedRef)(observeLinkVisibilityOnMount, childRef);
    const childProps = {
        ref: mergedRef,
        onClick (e) {
            if ("TURBOPACK compile-time truthy", 1) {
                if (!e) {
                    throw new Error(`Component rendered inside next/link has to pass click event to "onClick" prop.`);
                }
            }
            if (!legacyBehavior && typeof onClick === 'function') {
                onClick(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onClick === 'function') {
                child.props.onClick(e);
            }
            if (!router) {
                return;
            }
            if (e.defaultPrevented) {
                return;
            }
            // This is only reported to `onRouterTransitionStart`, which is public
            // API, so every value that asks for more than the shell is reported as
            // `'full'`.
            const prefetchIntent = prefetchProp === false ? 'none' : prefetchProp === true || prefetchProp === 'prefetch' || prefetchProp === 'navigation' ? 'full' : 'auto';
            linkClicked(e, formattedHref, linkInstanceRef, replace, scroll, onNavigate, transitionTypes, prefetchIntent);
        },
        onMouseEnter (e) {
            if (!legacyBehavior && typeof onMouseEnterProp === 'function') {
                onMouseEnterProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onMouseEnter === 'function') {
                child.props.onMouseEnter(e);
            }
            if (!router) {
                return;
            }
            if ("TURBOPACK compile-time truthy", 1) {
                return;
            }
            //TURBOPACK unreachable
            ;
            const upgradeToDynamicPrefetch = undefined;
        },
        onTouchStart: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : function onTouchStart(e) {
            if (!legacyBehavior && typeof onTouchStartProp === 'function') {
                onTouchStartProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onTouchStart === 'function') {
                child.props.onTouchStart(e);
            }
            if (!router) {
                return;
            }
            if (!prefetchEnabled) {
                return;
            }
            const upgradeToDynamicPrefetch = unstable_dynamicOnHover === true;
            (0, _links.onNavigationIntent)(e.currentTarget, upgradeToDynamicPrefetch);
        }
    };
    // If the url is absolute, we can bypass the logic to prepend the basePath.
    if ((0, _utils.isAbsoluteUrl)(formattedHref)) {
        childProps.href = formattedHref;
    } else if (!legacyBehavior || passHref || child.type === 'a' && !('href' in child.props)) {
        childProps.href = (0, _addbasepath.addBasePath)(formattedHref);
    }
    let link;
    if (legacyBehavior) {
        if ("TURBOPACK compile-time truthy", 1) {
            const { errorOnce } = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/error-once.js [app-client] (ecmascript)");
            errorOnce('`legacyBehavior` is deprecated and will be removed in a future ' + 'release. A codemod is available to upgrade your components:\n\n' + 'npx @next/codemod@latest new-link .\n\n' + 'Learn more: https://nextjs.org/docs/app/building-your-application/upgrading/codemods#remove-a-tags-from-link-components');
        }
        link = /*#__PURE__*/ _react.default.cloneElement(child, childProps);
    } else {
        link = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            ...restProps,
            ...childProps,
            children: children
        });
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(LinkStatusContext.Provider, {
        value: linkStatus,
        children: link
    });
}
const LinkStatusContext = /*#__PURE__*/ (0, _react.createContext)(_links.IDLE_LINK_STATUS);
const useLinkStatus = ()=>{
    return (0, _react.useContext)(LinkStatusContext);
};
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/bfcache-state-manager.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "useRouterBFCache", {
    enumerable: true,
    get: function() {
        return useRouterBFCache;
    }
});
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// When the flag is disabled, only track the currently active tree
const MAX_BF_CACHE_ENTRIES = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 1;
function useRouterBFCache(activeTree, activeRenderTree, activeStateKey) {
    // The currently active entry. The entries form a linked list, sorted in
    // order of most recently active. This allows us to reuse parts of the list
    // without cloning, unless there's a reordering or removal.
    // TODO: Once we start tracking back/forward history at each route level,
    // we should use the history order instead. In other words, when traversing
    // to an existing entry as a result of a popstate event, we should maintain
    // the existing order instead of moving it to the front of the list. I think
    // an initial implementation of this could be to pass an incrementing id
    // to history.pushState/replaceState, then use that here for ordering.
    const [prevActiveEntry, setPrevActiveEntry] = (0, _react.useState)(()=>{
        const initialEntry = {
            tree: activeTree,
            renderTree: activeRenderTree,
            stateKey: activeStateKey,
            next: null
        };
        return initialEntry;
    });
    if (prevActiveEntry.tree === activeTree) {
        // Fast path. The active tree hasn't changed, so we can reuse the
        // existing state.
        return prevActiveEntry;
    }
    // The route tree changed. Note that this doesn't mean that the tree changed
    // *at this level* — the change may be due to a child route. Either way, we
    // need to either add or update the router tree in the bfcache.
    //
    // The rest of the code looks more complicated than it actually is because we
    // can't mutate the state in place; we have to copy-on-write.
    // Create a new entry for the active cache key. This is the head of the new
    // linked list.
    const newActiveEntry = {
        tree: activeTree,
        renderTree: activeRenderTree,
        stateKey: activeStateKey,
        next: null
    };
    // We need to append the old list onto the new list. If the head of the new
    // list was already present in the cache, then we'll need to clone everything
    // that came before it. Then we can reuse the rest.
    let n = 1;
    let oldEntry = prevActiveEntry;
    let clonedEntry = newActiveEntry;
    while(oldEntry !== null && n < MAX_BF_CACHE_ENTRIES){
        if (oldEntry.stateKey === activeStateKey) {
            // Fast path. This entry in the old list that corresponds to the key that
            // is now active. We've already placed a clone of this entry at the front
            // of the new list. We can reuse the rest of the old list without cloning.
            // NOTE: We don't need to worry about eviction in this case because we
            // haven't increased the size of the cache, and we assume the max size
            // is constant across renders. If we were to change it to a dynamic limit,
            // then the implementation would need to account for that.
            clonedEntry.next = oldEntry.next;
            break;
        } else {
            // Clone the entry and append it to the list.
            n++;
            const entry = {
                tree: oldEntry.tree,
                renderTree: oldEntry.renderTree,
                stateKey: oldEntry.stateKey,
                next: null
            };
            clonedEntry.next = entry;
            clonedEntry = entry;
        }
        oldEntry = oldEntry.next;
    }
    setPrevActiveEntry(newActiveEntry);
    return newActiveEntry;
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


// Browser variant of `./client-boundary-params`. In the browser the params and
// searchParams are created at render time rather than dynamically tracked.
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    createClientParams: null,
    createClientSearchParams: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    createClientParams: function() {
        return _paramsbrowser.createRenderParamsFromClient;
    },
    createClientSearchParams: function() {
        return _searchparamsbrowser.createRenderSearchParamsFromClient;
    }
});
const _paramsbrowser = __turbopack_context__.r("[project]/node_modules/next/dist/client/request/params.browser.js [app-client] (ecmascript)");
const _searchparamsbrowser = __turbopack_context__.r("[project]/node_modules/next/dist/client/request/search-params.browser.js [app-client] (ecmascript)");
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/client-page.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClientPageRoot", {
    enumerable: true,
    get: function() {
        return ClientPageRoot;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _routeparams = __turbopack_context__.r("[project]/node_modules/next/dist/client/route-params.js [app-client] (ecmascript)");
const _hooksclientcontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/hooks-client-context.shared-runtime.js [app-client] (ecmascript)");
const _clientboundaryparams = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)");
function ClientPageRoot({ Component, serverProvidedParams }) {
    let searchParams;
    let params;
    if (serverProvidedParams !== null) {
        searchParams = serverProvidedParams.searchParams;
        params = serverProvidedParams.params;
    } else {
        // When Cache Components is enabled, the server does not pass the params as
        // props; they are parsed on the client and passed via context.
        const layoutRouterContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
        params = layoutRouterContext !== null ? layoutRouterContext.parentParams : {};
        // This is an intentional behavior change: when Cache Components is enabled,
        // client segments receive the "canonical" search params, not the
        // rewritten ones. Users should either call useSearchParams directly or pass
        // the rewritten ones in from a Server Component.
        // TODO: Log a deprecation error when this object is accessed
        searchParams = (0, _routeparams.urlSearchParamsToParsedUrlQuery)((0, _react.use)(_hooksclientcontextsharedruntime.SearchParamsContext));
    }
    const clientSearchParams = (0, _clientboundaryparams.createClientSearchParams)(searchParams);
    const clientParams = (0, _clientboundaryparams.createClientParams)(params);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(Component, {
        params: clientParams,
        searchParams: clientSearchParams
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/client-segment.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClientSegmentRoot", {
    enumerable: true,
    get: function() {
        return ClientSegmentRoot;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _clientboundaryparams = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)");
function ClientSegmentRoot({ Component, slots, serverProvidedParams }) {
    let params;
    if (serverProvidedParams !== null) {
        params = serverProvidedParams.params;
    } else {
        // When Cache Components is enabled, the server does not pass the params
        // as props; they are parsed on the client and passed via context.
        const layoutRouterContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
        params = layoutRouterContext !== null ? layoutRouterContext.parentParams : {};
    }
    const clientParams = (0, _clientboundaryparams.createClientParams)(params);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(Component, {
        ...slots,
        params: clientParams
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/instant-validation/boundary.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    InstantValidationBoundaryContext: null,
    PlaceValidationBoundaryBelowThisLevel: null,
    RenderValidationBoundaryAtThisLevel: null,
    SlotMarker: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    InstantValidationBoundaryContext: function() {
        return _impl.InstantValidationBoundaryContext;
    },
    PlaceValidationBoundaryBelowThisLevel: function() {
        return _impl.PlaceValidationBoundaryBelowThisLevel;
    },
    RenderValidationBoundaryAtThisLevel: function() {
        return _impl.RenderValidationBoundaryAtThisLevel;
    },
    SlotMarker: function() {
        return _impl.SlotMarker;
    }
});
const _impl = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/instant-validation/impl.browser.js [app-client] (ecmascript)");
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/instant-validation/impl.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    InstantValidationBoundaryContext: null,
    PlaceValidationBoundaryBelowThisLevel: null,
    RenderValidationBoundaryAtThisLevel: null,
    SlotMarker: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    InstantValidationBoundaryContext: function() {
        return InstantValidationBoundaryContext;
    },
    PlaceValidationBoundaryBelowThisLevel: function() {
        return PlaceValidationBoundaryBelowThisLevel;
    },
    RenderValidationBoundaryAtThisLevel: function() {
        return RenderValidationBoundaryAtThisLevel;
    },
    SlotMarker: function() {
        return SlotMarker;
    }
});
const InstantValidationBoundaryContext = null;
const PlaceValidationBoundaryBelowThisLevel = null;
const RenderValidationBoundaryAtThisLevel = null;
const SlotMarker = null;
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/layout-router.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    LoadingBoundaryProvider: null,
    default: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    LoadingBoundaryProvider: function() {
        return LoadingBoundaryProvider;
    },
    /**
 * OuterLayoutRouter handles the current segment as well as <Offscreen> rendering of other segments.
 * It can be rendered next to each other with a different `parallelRouterKey`, allowing for Parallel routes.
 */ default: function() {
        return OuterLayoutRouter;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _unresolvedthenable = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/unresolved-thenable.js [app-client] (ecmascript)");
const _errorboundary = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/error-boundary.js [app-client] (ecmascript)");
const _disablesmoothscroll = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/disable-smooth-scroll.js [app-client] (ecmascript)");
const _redirectboundary = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/redirect-boundary.js [app-client] (ecmascript)");
const _errorboundary1 = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/http-access-fallback/error-boundary.js [app-client] (ecmascript)");
const _boundary = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/instant-validation/boundary.js [app-client] (ecmascript)");
const _createsegmentkey = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/router-reducer/create-segment-key.browser.js [app-client] (ecmascript)");
const _bfcachestatemanager = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/bfcache-state-manager.js [app-client] (ecmascript)");
const _apppaths = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/app-paths.js [app-client] (ecmascript)");
const _hooksclientcontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/hooks-client-context.shared-runtime.js [app-client] (ecmascript)");
const _routeparams = __turbopack_context__.r("[project]/node_modules/next/dist/client/route-params.js [app-client] (ecmascript)");
const _rendertree = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/render-tree.js [app-client] (ecmascript)");
/**
 * Resolve the root scroll padding used by the viewport check.
 *
 * Computed lengths serialize as pixels, but percentages remain relative to
 * the scrollport. Preserve the existing behavior for values that still
 * contain unresolved CSS math.
 */ function getScrollPaddingTopInPixels(htmlElement, viewportHeight) {
    const scrollPaddingTop = getComputedStyle(htmlElement).scrollPaddingTop;
    const value = Number.parseFloat(scrollPaddingTop);
    if (!Number.isFinite(value) || value < 0) {
        return 0;
    }
    if (scrollPaddingTop.endsWith('px')) {
        return value;
    }
    if (scrollPaddingTop.endsWith('%')) {
        return value / 100 * viewportHeight;
    }
    return 0;
}
/**
 * Check where the top corner of the HTMLElement is relative to the usable
 * viewport.
 *
 * Scroll padding is resolved lazily so an empty Fragment does not trigger a
 * computed style read. The caller caches the value for the second check.
 */ function getScrollTargetState(instance, viewportHeight, getScrollPaddingTop) {
    const rects = instance.getClientRects();
    if (rects.length === 0) {
        return 0;
    }
    let elementTop = Number.POSITIVE_INFINITY;
    for(let i = 0; i < rects.length; i++){
        const rect = rects[i];
        if (rect.top < elementTop) {
            elementTop = rect.top;
        }
    }
    return elementTop >= getScrollPaddingTop() && elementTop <= viewportHeight ? 1 : 2;
}
/**
 * Find the DOM node for a hash fragment.
 * If `top` the page has to scroll to the top of the page. This mirrors the browser's behavior.
 * If the hash fragment is an id, the page has to scroll to the element with that id.
 * If the hash fragment is a name, the page has to scroll to the first element with that name.
 */ function getHashFragmentDomNode(hashFragment) {
    // If the hash fragment is `top` the page has to scroll to the top of the page.
    if (hashFragment === 'top') {
        return document.body;
    }
    // If the hash fragment is an id, the page has to scroll to the element with that id.
    return document.getElementById(hashFragment) ?? // If the hash fragment is a name, the page has to scroll to the first element with that name.
    document.getElementsByName(hashFragment)[0] ?? null;
}
/**
 * Uses Fragment refs for scrolling.
 * Does not focus the first host descendant.
 */ function InnerScrollHandler(props) {
    const childrenRef = _react.default.useRef(null);
    (0, _react.useLayoutEffect)(()=>{
        const { scrollRef: scrollHandlerRef, renderTree } = props;
        const scrollRef = scrollHandlerRef.forceScroll ? scrollHandlerRef.scrollRef : renderTree.data.scrollRef;
        if (scrollRef === null || !scrollRef.current) return;
        let instance = null;
        const hashFragment = scrollHandlerRef.hashFragment;
        if (hashFragment) {
            instance = getHashFragmentDomNode(hashFragment);
            if (instance === null) {
                // A missing hash target is still a handled scroll intent. Do not
                // fall back to the route Fragment or leave the intent pending.
                scrollRef.current = false;
                scrollHandlerRef.onlyHashChange = false;
                scrollHandlerRef.hashFragment = null;
                return;
            }
        } else {
            instance = childrenRef.current;
        }
        // If there is no DOM node this layout-router level is skipped. It'll be handled higher-up in the tree.
        if (instance === null) {
            return;
        }
        let didHandleScroll = false;
        (0, _disablesmoothscroll.disableSmoothScrollDuringRouteTransition)(()=>{
            const htmlElement = document.documentElement;
            let viewportHeight = null;
            let initialTargetState = null;
            let scrollPaddingTop = null;
            const getScrollPaddingTop = ()=>{
                if (scrollPaddingTop === null) {
                    // Reuse the style and layout update from the geometry read.
                    scrollPaddingTop = getScrollPaddingTopInPixels(htmlElement, viewportHeight);
                }
                return scrollPaddingTop;
            };
            if (!hashFragment) {
                // Store the current viewport height because reading `clientHeight` causes a reflow,
                // and it won't change during this function.
                viewportHeight = htmlElement.clientHeight;
                initialTargetState = getScrollTargetState(instance, viewportHeight, getScrollPaddingTop);
                // An empty Fragment is not a scroll target. In particular, avoid
                // React's sibling fallback and leave the scroll signal available
                // for another changed segment.
                if (initialTargetState === 0) {
                    return;
                }
            }
            didHandleScroll = true;
            // Mark as scrolled so no other segment scrolls for this navigation.
            scrollRef.current = false;
            // This handler intentionally leaves focus untouched; resetting focus on
            // navigation is deferred.
            // In case of hash scroll, we only need to scroll the element into view
            if (hashFragment) {
                instance.scrollIntoView();
                return;
            }
            // If the element's top edge is already in the viewport, exit early.
            if (initialTargetState === 1) {
                return;
            }
            // Otherwise, try scrolling go the top of the document to be backward compatible with pages
            // scrollIntoView() called on `<html/>` element scrolls horizontally on chrome and firefox (that shouldn't happen)
            // We could use it to scroll horizontally following RTL but that also seems to be broken - it will always scroll left
            // scrollLeft = 0 also seems to ignore RTL and manually checking for RTL is too much hassle so we will scroll just vertically
            htmlElement.scrollTop = 0;
            // Scroll to domNode if domNode is not in viewport when scrolled to top of document
            if (getScrollTargetState(instance, viewportHeight, getScrollPaddingTop) === 2) {
                // Scroll into view doesn't scroll horizontally by default when not needed
                instance.scrollIntoView();
            }
        }, {
            // We will force layout by querying domNode position
            dontForceLayout: true,
            onlyHashChange: scrollHandlerRef.onlyHashChange
        });
        if (!didHandleScroll) {
            return;
        }
        // Mutate after scrolling so that it can be read by `disableSmoothScrollDuringRouteTransition`
        scrollHandlerRef.onlyHashChange = false;
        scrollHandlerRef.hashFragment = null;
    }, // but be prepared for lots of manual testing.
    undefined);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_react.Fragment, {
        ref: childrenRef,
        children: props.children
    });
}
function ScrollHandler({ children, renderTree }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.GlobalLayoutRouterContext);
    if (!context) {
        throw new Error('invariant global layout router not mounted');
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(InnerScrollHandler, {
        scrollRef: context.scrollRef,
        renderTree: renderTree,
        children: children
    });
}
/**
 * InnerLayoutRouter handles rendering the provided segment based on the cache.
 */ function InnerLayoutRouter({ tree, segmentPath, debugNameContext, renderTree, params, url, isActive }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.GlobalLayoutRouterContext);
    const parentNavPromises = (0, _react.useContext)(_hooksclientcontextsharedruntime.NavigationPromisesContext);
    if (!context) {
        throw new Error('invariant global layout router not mounted');
    }
    // `rsc` represents the renderable node for this segment.
    // If this segment has a `prefetchRsc`, it's the statically prefetched data.
    // We should use that on initial render instead of `rsc`. Then we'll switch
    // to `rsc` when the dynamic response streams in.
    //
    // If no prefetch data is available, then we go straight to rendering `rsc`.
    const resolvedPrefetchRsc = renderTree.data.prefetchRsc !== null ? renderTree.data.prefetchRsc : renderTree.data.rsc;
    // We use `useDeferredValue` to handle switching between the prefetched and
    // final values. The second argument is returned on initial render, then it
    // re-renders with the first argument.
    const rsc = (0, _react.useDeferredValue)(renderTree.data.rsc, resolvedPrefetchRsc);
    // `rsc` is either a React node or a promise for a React node, except we
    // special case `null` to represent that this segment's data is missing. If
    // it's a promise, we need to unwrap it so we can determine whether or not the
    // data is missing.
    let resolvedRsc;
    if ((0, _rendertree.isDeferredRsc)(rsc)) {
        const unwrappedRsc = (0, _react.use)(rsc);
        if (unwrappedRsc === null) {
            // If the promise was resolved to `null`, it means the data for this
            // segment was not returned by the server. Suspend indefinitely. When this
            // happens, the router is responsible for triggering a new state update to
            // un-suspend this segment.
            (0, _react.use)(_unresolvedthenable.unresolvedThenable);
        }
        resolvedRsc = unwrappedRsc;
    } else {
        // This is not a deferred RSC promise. Don't need to unwrap it.
        if (rsc === null) {
            (0, _react.use)(_unresolvedthenable.unresolvedThenable);
        }
        resolvedRsc = rsc;
    }
    // In dev, we create a NavigationPromisesContext containing the instrumented promises that provide
    // `useSelectedLayoutSegment` and `useSelectedLayoutSegments`.
    // Promises are cached outside of render to survive suspense retries.
    let navigationPromises = null;
    if ("TURBOPACK compile-time truthy", 1) {
        const { createNestedLayoutNavigationPromises } = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation-devtools.js [app-client] (ecmascript)");
        navigationPromises = createNestedLayoutNavigationPromises(tree, parentNavPromises);
    }
    let children = resolvedRsc;
    if (navigationPromises) {
        children = /*#__PURE__*/ (0, _jsxruntime.jsx)(_hooksclientcontextsharedruntime.NavigationPromisesContext.Provider, {
            value: navigationPromises,
            children: resolvedRsc
        });
    }
    children = /*#__PURE__*/ (0, _jsxruntime.jsx)(_approutercontextsharedruntime.LayoutRouterContext.Provider, {
        value: {
            parentTree: tree,
            parentRenderTree: renderTree,
            parentSegmentPath: segmentPath,
            parentParams: params,
            // This is always set to null as we enter a child segment. It's
            // populated by LoadingBoundaryProvider the next time we reach a
            // loading boundary.
            parentLoadingData: null,
            debugNameContext: debugNameContext,
            // TODO-APP: overriding of url for parallel routes
            url: url,
            isActive: isActive
        },
        children: children
    });
    return children;
}
function LoadingBoundaryProvider({ loading, children }) {
    // Provides the data needed to render a loading.tsx boundary, via context.
    //
    // loading.tsx creates a Suspense boundary around each of a layout's child
    // slots. (Might be bit confusing to think about the data flow, but: if
    // loading.tsx and layout.tsx are in the same directory, they are assigned
    // to the same render tree.)
    //
    // This provider component does not render the Suspense boundary directly;
    // that's handled by LoadingBoundary.
    //
    // TODO: For simplicity, we should combine this provider with LoadingBoundary
    // and render the Suspense boundary directly. The only real benefit of doing
    // it separately is so that when there are multiple parallel routes, we only
    // send the boundary data once, rather than once per child. But that's a
    // negligible benefit and can be achieved via caching instead.
    const parentContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
    if (parentContext === null) {
        return children;
    }
    // All values except for parentLoadingData are the same as the parent context.
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_approutercontextsharedruntime.LayoutRouterContext.Provider, {
        value: {
            parentTree: parentContext.parentTree,
            parentRenderTree: parentContext.parentRenderTree,
            parentSegmentPath: parentContext.parentSegmentPath,
            parentParams: parentContext.parentParams,
            parentLoadingData: loading,
            debugNameContext: parentContext.debugNameContext,
            url: parentContext.url,
            isActive: parentContext.isActive
        },
        children: children
    });
}
/**
 * Renders suspense boundary with the provided "loading" property as the fallback.
 * If no loading property is provided it renders the children without a suspense boundary.
 */ function LoadingBoundary({ name, loading, children }) {
    // TODO: For LoadingBoundary, and the other built-in boundary types, don't
    // wrap in an extra function component if no user-defined boundary is
    // provided. In other words, inline this conditional wrapping logic into
    // the parent component. More efficient and keeps unnecessary junk out of
    // the component stack.
    if (loading !== null) {
        const loadingRsc = loading[0];
        const loadingStyles = loading[1];
        const loadingScripts = loading[2];
        return /*#__PURE__*/ (0, _jsxruntime.jsx)(_react.Suspense, {
            name: name,
            fallback: /*#__PURE__*/ (0, _jsxruntime.jsxs)(_jsxruntime.Fragment, {
                children: [
                    loadingStyles,
                    loadingScripts,
                    loadingRsc
                ]
            }),
            children: children
        });
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: children
    });
}
function OuterLayoutRouter({ parallelRouterKey, error, errorStyles, errorScripts, templateStyles, templateScripts, template, notFound, forbidden, unauthorized, segmentViewBoundaries }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.LayoutRouterContext);
    if (!context) {
        throw new Error('invariant expected layout router to be mounted');
    }
    const { parentTree, parentRenderTree, parentSegmentPath, parentParams, parentLoadingData, url, isActive, debugNameContext } = context;
    // Get the render tree for this segment by reading it from the parent segment's
    // child map.
    const parentTreeSegment = parentTree[0];
    const segmentPath = parentSegmentPath === null ? // the code. We should clean this up.
    [
        parallelRouterKey
    ] : parentSegmentPath.concat([
        parentTreeSegment,
        parallelRouterKey
    ]);
    // The "state" key of a segment is the one passed to React. In the browser it
    // represents the identity of the UI tree. Whenever the state key changes,
    // the tree is recreated and the state is reset. In the App Router model,
    // search params do not cause state to be lost, so two segments with the same
    // segment path but different search params should have the same state key.
    // On the server, the key describes the segment's structure instead, so it
    // stays the same when unknown params become known during HTML resume.
    //
    // Whether the data can be reused is tracked separately, by the segment
    // cache's vary paths.
    const activeTree = parentTree[1][parallelRouterKey];
    const activeRenderTree = parentRenderTree.slots?.get(parallelRouterKey);
    if (activeTree === undefined || activeRenderTree === undefined) {
        // Could not find a matching segment. The client tree is inconsistent with
        // the server tree. Suspend indefinitely; the router will have already
        // detected the inconsistency when handling the server response, and
        // triggered a refresh of the page to recover.
        (0, _react.use)(_unresolvedthenable.unresolvedThenable);
    }
    let maybeValidationBoundaryId = null;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const activeSegment = activeTree[0];
    const activeStateKey = (0, _createsegmentkey.createSegmentKey)(activeSegment);
    // At each level of the route tree, not only do we render the currently
    // active segment — we also render the last N segments that were active at
    // this level inside a hidden <Activity> boundary, to preserve their state
    // if or when the user navigates to them again.
    //
    // bfcacheEntry is a linked list of FlightRouterStates.
    let bfcacheEntry = (0, _bfcachestatemanager.useRouterBFCache)(activeTree, activeRenderTree, activeStateKey);
    let children = [];
    do {
        const tree = bfcacheEntry.tree;
        const renderTree = bfcacheEntry.renderTree;
        const stateKey = bfcacheEntry.stateKey;
        const segment = tree[0];
        /*
    - Error boundary
      - Only renders error boundary if error component is provided.
      - Rendered for each segment to ensure they have their own error state.
      - When gracefully degrade for bots, skip rendering error boundary.
    - Loading boundary
      - Only renders suspense boundary if loading components is provided.
      - Rendered for each segment to ensure they have their own loading state.
      - Passed to the router during rendering to ensure it can be immediately rendered when suspending on a Flight fetch.
  */ let segmentBoundaryTriggerNode = null;
        let segmentViewStateNode = null;
        if ("TURBOPACK compile-time truthy", 1) {
            const { SegmentBoundaryTriggerNode, SegmentViewStateNode } = __turbopack_context__.r("[project]/node_modules/next/dist/next-devtools/userspace/app/segment-explorer-node.js [app-client] (ecmascript)");
            const pagePrefix = (0, _apppaths.normalizeAppPath)(url);
            segmentViewStateNode = /*#__PURE__*/ (0, _jsxruntime.jsx)(SegmentViewStateNode, {
                page: pagePrefix
            }, pagePrefix);
            segmentBoundaryTriggerNode = /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
                children: /*#__PURE__*/ (0, _jsxruntime.jsx)(SegmentBoundaryTriggerNode, {})
            });
        }
        let params = parentParams;
        if (Array.isArray(segment)) {
            // This segment contains a route param. Accumulate these as we traverse
            // down the router tree. The result represents the set of params that
            // the layout/page components are permitted to access below this point.
            const paramName = segment[0];
            const paramCacheKey = segment[1];
            const paramType = segment[2];
            const paramValue = (0, _routeparams.getParamValueFromCacheKey)(paramCacheKey, paramType);
            if (paramValue !== null) {
                params = {
                    ...parentParams,
                    [paramName]: paramValue
                };
            }
        }
        const debugName = getBoundaryDebugNameFromSegment(segment);
        // `debugNameContext` represents the nearest non-"virtual" parent segment.
        // `getBoundaryDebugNameFromSegment` returns undefined for virtual segments.
        // So if `debugName` is undefined, the context is passed through unchanged.
        const childDebugNameContext = debugName ?? debugNameContext;
        // In practical terms, clicking this name in the Suspense DevTools
        // should select the child slots of that layout.
        //
        // So the name we apply to the Activity boundary is actually based on
        // the nearest parent segments.
        //
        // We skip over "virtual" parents, i.e. ones inserted by Next.js that
        // don't correspond to application-defined code.
        const isVirtual = debugName === undefined;
        const debugNameToDisplay = isVirtual ? undefined : debugNameContext;
        let templateValue = /*#__PURE__*/ (0, _jsxruntime.jsxs)(ScrollHandler, {
            renderTree: renderTree,
            children: [
                /*#__PURE__*/ (0, _jsxruntime.jsx)(_errorboundary.ErrorBoundary, {
                    errorComponent: error,
                    errorStyles: errorStyles,
                    errorScripts: errorScripts,
                    children: /*#__PURE__*/ (0, _jsxruntime.jsx)(LoadingBoundary, {
                        name: debugNameToDisplay,
                        // TODO: The loading module data for a segment is stored on the
                        // parent, then applied to each of that parent segment's
                        // parallel route slots. In the simple case where there's only
                        // one parallel route (the `children` slot), this is no
                        // different from if the loading module data were stored on the
                        // child directly. But I'm not sure this actually makes sense
                        // when there are multiple parallel routes. It's not a huge
                        // issue because you always have the option to define a narrower
                        // loading boundary for a particular slot. But this sort of
                        // smells like an implementation accident to me.
                        loading: parentLoadingData,
                        children: /*#__PURE__*/ (0, _jsxruntime.jsx)(_errorboundary1.HTTPAccessFallbackBoundary, {
                            notFound: notFound,
                            forbidden: forbidden,
                            unauthorized: unauthorized,
                            children: /*#__PURE__*/ (0, _jsxruntime.jsxs)(_redirectboundary.RedirectBoundary, {
                                children: [
                                    /*#__PURE__*/ (0, _jsxruntime.jsx)(InnerLayoutRouter, {
                                        url: url,
                                        tree: tree,
                                        params: params,
                                        renderTree: renderTree,
                                        segmentPath: segmentPath,
                                        debugNameContext: childDebugNameContext,
                                        isActive: isActive && stateKey === activeStateKey
                                    }),
                                    segmentBoundaryTriggerNode
                                ]
                            })
                        })
                    })
                }),
                segmentViewStateNode
            ]
        });
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        let child = /*#__PURE__*/ (0, _jsxruntime.jsxs)(_approutercontextsharedruntime.TemplateContext.Provider, {
            value: templateValue,
            children: [
                templateStyles,
                templateScripts,
                template
            ]
        }, stateKey);
        if ("TURBOPACK compile-time truthy", 1) {
            const { SegmentStateProvider } = __turbopack_context__.r("[project]/node_modules/next/dist/next-devtools/userspace/app/segment-explorer-node.js [app-client] (ecmascript)");
            child = /*#__PURE__*/ (0, _jsxruntime.jsxs)(SegmentStateProvider, {
                children: [
                    child,
                    segmentViewBoundaries
                ]
            }, stateKey);
        }
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        children.push(child);
        bfcacheEntry = bfcacheEntry.next;
    }while (bfcacheEntry !== null)
    return children;
}
function getBoundaryDebugNameFromSegment(segment) {
    if (segment === '/') {
        // Reached the root
        return '/';
    }
    if (typeof segment === 'string') {
        if (isVirtualLayout(segment)) {
            return undefined;
        } else {
            return segment + '/';
        }
    }
    const paramCacheKey = segment[1];
    return paramCacheKey + '/';
}
function isVirtualLayout(segment) {
    return(// (like __PAGE__ and __DEFAULT__) to avoid collisions with
    // user-defined route groups.
    segment === '(__SLOT__)');
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/components/render-from-template-context.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return RenderFromTemplateContext;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
function RenderFromTemplateContext() {
    const children = (0, _react.useContext)(_approutercontextsharedruntime.TemplateContext);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: children
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/request/params.browser.dev.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderParamsFromClient;
    }
});
const _reflect = __turbopack_context__.r("[project]/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)");
const _reflectutils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)");
const CachedParams = new WeakMap();
function makeDynamicallyTrackedParamsWithDevWarnings(underlyingParams) {
    const cachedParams = CachedParams.get(underlyingParams);
    if (cachedParams) {
        return cachedParams;
    }
    const promise = Promise.resolve(underlyingParams);
    const proxiedProperties = new Set();
    Object.keys(underlyingParams).forEach((prop)=>{
        if (_reflectutils.wellKnownProperties.has(prop)) {
        // These properties cannot be shadowed because they need to be the
        // true underlying value for Promises to work correctly at runtime
        } else {
            proxiedProperties.add(prop);
        }
    });
    const proxiedPromise = new Proxy(promise, {
        get (target, prop, receiver) {
            if (typeof prop === 'string') {
                if (proxiedProperties.has(prop)) {
                    const expression = (0, _reflectutils.describeStringPropertyAccess)('params', prop);
                    warnForSyncAccess(expression);
                }
            }
            return _reflect.ReflectAdapter.get(target, prop, receiver);
        },
        set (target, prop, value, receiver) {
            if (typeof prop === 'string') {
                proxiedProperties.delete(prop);
            }
            return _reflect.ReflectAdapter.set(target, prop, value, receiver);
        },
        ownKeys (target) {
            warnForEnumeration();
            return Reflect.ownKeys(target);
        }
    });
    proxiedPromise.status = 'fulfilled';
    proxiedPromise.value = underlyingParams;
    CachedParams.set(underlyingParams, proxiedPromise);
    return proxiedPromise;
}
function warnForSyncAccess(expression) {
    console.error(`A param property was accessed directly with ${expression}. ` + `\`params\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function warnForEnumeration() {
    console.error(`params are being enumerated. ` + `\`params\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function createRenderParamsFromClient(clientParams) {
    return makeDynamicallyTrackedParamsWithDevWarnings(clientParams);
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/request/params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderParamsFromClient;
    }
});
const createRenderParamsFromClient = ("TURBOPACK compile-time truthy", 1) ? __turbopack_context__.r("[project]/node_modules/next/dist/client/request/params.browser.dev.js [app-client] (ecmascript)").createRenderParamsFromClient : "TURBOPACK unreachable";
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/request/search-params.browser.dev.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderSearchParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderSearchParamsFromClient;
    }
});
const _reflect = __turbopack_context__.r("[project]/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)");
const _reflectutils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)");
const CachedSearchParams = new WeakMap();
function makeUntrackedSearchParamsWithDevWarnings(underlyingSearchParams) {
    const cachedSearchParams = CachedSearchParams.get(underlyingSearchParams);
    if (cachedSearchParams) {
        return cachedSearchParams;
    }
    const proxiedProperties = new Set();
    const promise = Promise.resolve(underlyingSearchParams);
    Object.keys(underlyingSearchParams).forEach((prop)=>{
        if (_reflectutils.wellKnownProperties.has(prop)) {
        // These properties cannot be shadowed because they need to be the
        // true underlying value for Promises to work correctly at runtime
        } else {
            proxiedProperties.add(prop);
        }
    });
    const proxiedPromise = new Proxy(promise, {
        get (target, prop, receiver) {
            if (typeof prop === 'string') {
                if (!_reflectutils.wellKnownProperties.has(prop) && (proxiedProperties.has(prop) || // We are accessing a property that doesn't exist on the promise nor
                // the underlying searchParams.
                Reflect.has(target, prop) === false)) {
                    const expression = (0, _reflectutils.describeStringPropertyAccess)('searchParams', prop);
                    warnForSyncAccess(expression);
                }
            }
            return _reflect.ReflectAdapter.get(target, prop, receiver);
        },
        set (target, prop, value, receiver) {
            if (typeof prop === 'string') {
                proxiedProperties.delete(prop);
            }
            return Reflect.set(target, prop, value, receiver);
        },
        has (target, prop) {
            if (typeof prop === 'string') {
                if (!_reflectutils.wellKnownProperties.has(prop) && (proxiedProperties.has(prop) || // We are accessing a property that doesn't exist on the promise nor
                // the underlying searchParams.
                Reflect.has(target, prop) === false)) {
                    const expression = (0, _reflectutils.describeHasCheckingStringProperty)('searchParams', prop);
                    warnForSyncAccess(expression);
                }
            }
            return Reflect.has(target, prop);
        },
        ownKeys (target) {
            warnForSyncSpread();
            return Reflect.ownKeys(target);
        }
    });
    proxiedPromise.status = 'fulfilled';
    proxiedPromise.value = underlyingSearchParams;
    CachedSearchParams.set(underlyingSearchParams, proxiedPromise);
    return proxiedPromise;
}
function warnForSyncAccess(expression) {
    console.error(`A searchParam property was accessed directly with ${expression}. ` + `\`searchParams\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function warnForSyncSpread() {
    console.error(`The keys of \`searchParams\` were accessed directly. ` + `\`searchParams\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function createRenderSearchParamsFromClient(underlyingSearchParams) {
    return makeUntrackedSearchParamsWithDevWarnings(underlyingSearchParams);
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/request/search-params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderSearchParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderSearchParamsFromClient;
    }
});
const createRenderSearchParamsFromClient = ("TURBOPACK compile-time truthy", 1) ? __turbopack_context__.r("[project]/node_modules/next/dist/client/request/search-params.browser.dev.js [app-client] (ecmascript)").createRenderSearchParamsFromClient : "TURBOPACK unreachable";
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/use-merged-ref.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "useMergedRef", {
    enumerable: true,
    get: function() {
        return useMergedRef;
    }
});
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
function useMergedRef(refA, refB) {
    const cleanupA = (0, _react.useRef)(null);
    const cleanupB = (0, _react.useRef)(null);
    // NOTE: In theory, we could skip the wrapping if only one of the refs is non-null.
    // (this happens often if the user doesn't pass a ref to Link/Form/Image)
    // But this can cause us to leak a cleanup-ref into user code (previously via `<Link legacyBehavior>`),
    // and the user might pass that ref into ref-merging library that doesn't support cleanup refs
    // (because it hasn't been updated for React 19)
    // which can then cause things to blow up, because a cleanup-returning ref gets called with `null`.
    // So in practice, it's safer to be defensive and always wrap the ref, even on React 19.
    return (0, _react.useCallback)((current)=>{
        if (current === null) {
            const cleanupFnA = cleanupA.current;
            if (cleanupFnA) {
                cleanupA.current = null;
                cleanupFnA();
            }
            const cleanupFnB = cleanupB.current;
            if (cleanupFnB) {
                cleanupB.current = null;
                cleanupFnB();
            }
        } else {
            if (refA) {
                cleanupA.current = applyRef(refA, current);
            }
            if (refB) {
                cleanupB.current = applyRef(refB, current);
            }
        }
    }, [
        refA,
        refB
    ]);
}
function applyRef(refA, current) {
    if (typeof refA === 'function') {
        const cleanup = refA(current);
        if (typeof cleanup === 'function') {
            return cleanup;
        } else {
            return ()=>refA(null);
        }
    } else {
        refA.current = current;
        return ()=>{
            refA.current = null;
        };
    }
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status && isValidElement(node._payload.value) ? node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),"[project]/node_modules/next/dist/lib/metadata/generate/icon-mark.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IconMark", {
    enumerable: true,
    get: function() {
        return IconMark;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const IconMark = ()=>{
    if (typeof window !== 'undefined') {
        return null;
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)("meta", {
        name: "\xabnxt-icon\xbb"
    });
};
}),"[project]/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReflectAdapter", {
    enumerable: true,
    get: function() {
        return ReflectAdapter;
    }
});
class ReflectAdapter {
    static get(target, prop, receiver) {
        const value = Reflect.get(target, prop, receiver);
        if (typeof value === 'function') {
            return value.bind(target);
        }
        return value;
    }
    static set(target, prop, value, receiver) {
        return Reflect.set(target, prop, value, receiver);
    }
    static has(target, prop) {
        return Reflect.has(target, prop);
    }
    static deleteProperty(target, prop) {
        return Reflect.deleteProperty(target, prop);
    }
}
}),"[project]/node_modules/next/dist/shared/lib/router/utils/disable-smooth-scroll.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * Run function with `scroll-behavior: auto` applied to `<html/>`.
 * This css change will be reverted after the function finishes.
 */ Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "disableSmoothScrollDuringRouteTransition", {
    enumerable: true,
    get: function() {
        return disableSmoothScrollDuringRouteTransition;
    }
});
function disableSmoothScrollDuringRouteTransition(fn, options = {}) {
    // if only the hash is changed, we don't need to disable smooth scrolling
    // we only care to prevent smooth scrolling when navigating to a new page to avoid jarring UX
    if (options.onlyHashChange) {
        fn();
        return;
    }
    const htmlElement = document.documentElement;
    const hasDataAttribute = htmlElement.dataset.scrollBehavior === 'smooth';
    if (!hasDataAttribute) {
        // Warn if smooth scrolling is detected but no data attribute is present
        if (("TURBOPACK compile-time value", "development") === 'development' && getComputedStyle(htmlElement).scrollBehavior === 'smooth') {
            const { warnOnce } = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/warn-once.js [app-client] (ecmascript)");
            warnOnce('Detected `scroll-behavior: smooth` on the `<html>` element. To disable smooth scrolling during route transitions, ' + 'add `data-scroll-behavior="smooth"` to your <html> element. ' + 'Learn more: https://nextjs.org/docs/messages/missing-data-scroll-behavior');
        }
        // No smooth scrolling configured, run directly without style manipulation
        fn();
        return;
    }
    // Proceed with temporarily disabling smooth scrolling
    const existing = htmlElement.style.scrollBehavior;
    htmlElement.style.scrollBehavior = 'auto';
    if (!options.dontForceLayout) {
        // In Chrome-based browsers we need to force reflow before calling `scrollTo`.
        // Otherwise it will not pickup the change in scrollBehavior
        // More info here: https://github.com/vercel/next.js/issues/40719#issuecomment-1336248042
        htmlElement.getClientRects();
    }
    fn();
    htmlElement.style.scrollBehavior = existing;
}
}),"[project]/node_modules/next/dist/shared/lib/router/utils/format-url.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


// Format function modified from nodejs
// Copyright Joyent, Inc. and other Node contributors.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
// USE OR OTHER DEALINGS IN THE SOFTWARE.
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    formatUrl: null,
    formatWithValidation: null,
    urlObjectKeys: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    formatUrl: function() {
        return formatUrl;
    },
    formatWithValidation: function() {
        return formatWithValidation;
    },
    urlObjectKeys: function() {
        return urlObjectKeys;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _querystring = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/querystring.js [app-client] (ecmascript)"));
const slashedProtocols = /https?|ftp|gopher|file/;
function formatUrl(urlObj) {
    let { auth, hostname } = urlObj;
    let protocol = urlObj.protocol || '';
    let pathname = urlObj.pathname || '';
    let hash = urlObj.hash || '';
    let query = urlObj.query || '';
    let host = false;
    auth = auth ? encodeURIComponent(auth).replace(/%3A/i, ':') + '@' : '';
    if (urlObj.host) {
        host = auth + urlObj.host;
    } else if (hostname) {
        host = auth + (~hostname.indexOf(':') ? `[${hostname}]` : hostname);
        if (urlObj.port) {
            host += ':' + urlObj.port;
        }
    }
    if (query && typeof query === 'object') {
        query = String(_querystring.urlQueryToSearchParams(query));
    }
    let search = urlObj.search || query && `?${query}` || '';
    if (protocol && !protocol.endsWith(':')) protocol += ':';
    if (urlObj.slashes || (!protocol || slashedProtocols.test(protocol)) && host !== false) {
        host = '//' + (host || '');
        if (pathname && pathname[0] !== '/') pathname = '/' + pathname;
    } else if (!host) {
        host = '';
    }
    if (hash && hash[0] !== '#') hash = '#' + hash;
    if (search && search[0] !== '?') search = '?' + search;
    pathname = pathname.replace(/[?#]/g, encodeURIComponent);
    search = search.replace('#', '%23');
    return `${protocol}${host}${pathname}${search}${hash}`;
}
const urlObjectKeys = [
    'auth',
    'hash',
    'host',
    'hostname',
    'href',
    'path',
    'pathname',
    'port',
    'protocol',
    'query',
    'search',
    'slashes'
];
function formatWithValidation(url) {
    if ("TURBOPACK compile-time truthy", 1) {
        if (url !== null && typeof url === 'object') {
            Object.keys(url).forEach((key)=>{
                if (!urlObjectKeys.includes(key)) {
                    console.warn(`Unknown key passed via urlObject into url.format: ${key}`);
                }
            });
        }
    }
    return formatUrl(url);
}
}),"[project]/node_modules/next/dist/shared/lib/router/utils/is-local-url.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "isLocalURL", {
    enumerable: true,
    get: function() {
        return isLocalURL;
    }
});
const _utils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)");
const _hasbasepath = __turbopack_context__.r("[project]/node_modules/next/dist/client/has-base-path.js [app-client] (ecmascript)");
function isLocalURL(url) {
    // prevent a hydration mismatch on href for url with anchor refs
    if (!(0, _utils.isAbsoluteUrl)(url)) return true;
    try {
        // absolute urls can be local if they are on the same origin
        const locationOrigin = (0, _utils.getLocationOrigin)();
        const resolved = new URL(url, locationOrigin);
        return resolved.origin === locationOrigin && (0, _hasbasepath.hasBasePath)(resolved.pathname);
    } catch (_) {
        return false;
    }
}
}),"[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    DecodeError: null,
    MiddlewareNotFoundError: null,
    MissingStaticPage: null,
    NormalizeError: null,
    PageNotFoundError: null,
    SP: null,
    ST: null,
    WEB_VITALS: null,
    execOnce: null,
    getDisplayName: null,
    getLocationOrigin: null,
    getURL: null,
    isAbsoluteUrl: null,
    isResSent: null,
    loadGetInitialProps: null,
    normalizeRepeatedSlashes: null,
    stringifyError: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    DecodeError: function() {
        return DecodeError;
    },
    MiddlewareNotFoundError: function() {
        return MiddlewareNotFoundError;
    },
    MissingStaticPage: function() {
        return MissingStaticPage;
    },
    NormalizeError: function() {
        return NormalizeError;
    },
    PageNotFoundError: function() {
        return PageNotFoundError;
    },
    SP: function() {
        return SP;
    },
    ST: function() {
        return ST;
    },
    WEB_VITALS: function() {
        return WEB_VITALS;
    },
    execOnce: function() {
        return execOnce;
    },
    getDisplayName: function() {
        return getDisplayName;
    },
    getLocationOrigin: function() {
        return getLocationOrigin;
    },
    getURL: function() {
        return getURL;
    },
    isAbsoluteUrl: function() {
        return isAbsoluteUrl;
    },
    isResSent: function() {
        return isResSent;
    },
    loadGetInitialProps: function() {
        return loadGetInitialProps;
    },
    normalizeRepeatedSlashes: function() {
        return normalizeRepeatedSlashes;
    },
    stringifyError: function() {
        return stringifyError;
    }
});
const WEB_VITALS = [
    'CLS',
    'FCP',
    'INP',
    'LCP',
    'TTFB'
];
function execOnce(fn) {
    let used = false;
    let result;
    return (...args)=>{
        if (!used) {
            used = true;
            result = fn(...args);
        }
        return result;
    };
}
// Scheme: https://tools.ietf.org/html/rfc3986#section-3.1
// Absolute URL: https://tools.ietf.org/html/rfc3986#section-4.3
const ABSOLUTE_URL_REGEX = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/;
const isAbsoluteUrl = (url)=>{
    // Fast path: an absolute URL must start with a letter (the scheme).
    // Check for a-z and A-Z without the cost of the regex.
    const c = url.charCodeAt(0);
    const isLetter = c >= 65 /* A */  && c <= 90 || c >= 97 /* a */  && c <= 122;
    /* z */ if (!isLetter) {
        return false;
    }
    return ABSOLUTE_URL_REGEX.test(url);
};
function getLocationOrigin() {
    const { protocol, hostname, port } = window.location;
    return `${protocol}//${hostname}${port ? ':' + port : ''}`;
}
function getURL() {
    const { href } = window.location;
    const origin = getLocationOrigin();
    return href.substring(origin.length);
}
function getDisplayName(Component) {
    return typeof Component === 'string' ? Component : Component.displayName || Component.name || 'Unknown';
}
function isResSent(res) {
    return res.finished || res.headersSent;
}
function normalizeRepeatedSlashes(url) {
    const urlParts = url.split('?');
    const urlNoQuery = urlParts[0];
    return urlNoQuery // first we replace any non-encoded backslashes with forward
    // then normalize repeated forward slashes
    .replace(/\\/g, '/').replace(/\/\/+/g, '/') + (urlParts[1] ? `?${urlParts.slice(1).join('?')}` : '');
}
async function loadGetInitialProps(App, ctx) {
    if ("TURBOPACK compile-time truthy", 1) {
        if (App.prototype?.getInitialProps) {
            const message = `"${getDisplayName(App)}.getInitialProps()" is defined as an instance method - visit https://nextjs.org/docs/messages/get-initial-props-as-an-instance-method for more information.`;
            throw new Error(message);
        }
    }
    // when called from _app `ctx` is nested in `ctx`
    const res = ctx.res || ctx.ctx && ctx.ctx.res;
    if (!App.getInitialProps) {
        if (ctx.ctx && ctx.Component) {
            // @ts-ignore pageProps default
            return {
                pageProps: await loadGetInitialProps(ctx.Component, ctx.ctx)
            };
        }
        return {};
    }
    const props = await App.getInitialProps(ctx);
    if (res && isResSent(res)) {
        return props;
    }
    if (!props) {
        const message = `"${getDisplayName(App)}.getInitialProps()" should resolve to an object. But found "${props}" instead.`;
        throw new Error(message);
    }
    if ("TURBOPACK compile-time truthy", 1) {
        if (Object.keys(props).length === 0 && !ctx.ctx) {
            console.warn(`${getDisplayName(App)} returned an empty object from \`getInitialProps\`. This de-optimizes and prevents automatic static optimization. https://nextjs.org/docs/messages/empty-object-getInitialProps`);
        }
    }
    return props;
}
const SP = typeof performance !== 'undefined';
const ST = SP && [
    'mark',
    'measure',
    'getEntriesByName'
].every((method)=>typeof performance[method] === 'function');
class DecodeError extends Error {
}
class NormalizeError extends Error {
}
class PageNotFoundError extends Error {
    constructor(page){
        super();
        this.code = 'ENOENT';
        this.name = 'PageNotFoundError';
        this.message = `Cannot find module for page: ${page}`;
    }
}
class MissingStaticPage extends Error {
    constructor(page, message){
        super();
        this.message = `Failed to load static file for page: ${page} ${message}`;
    }
}
class MiddlewareNotFoundError extends Error {
    constructor(){
        super();
        this.code = 'ENOENT';
        this.message = `Cannot find the middleware module`;
    }
}
function stringifyError(error) {
    return JSON.stringify({
        message: error.message,
        stack: error.stack
    });
}
}),"[project]/node_modules/next/dist/shared/lib/utils/error-once.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "errorOnce", {
    enumerable: true,
    get: function() {
        return errorOnce;
    }
});
let errorOnce = (_)=>{};
if ("TURBOPACK compile-time truthy", 1) {
    const errors = new Set();
    errorOnce = (msg)=>{
        if (!errors.has(msg)) {
            console.error(msg);
        }
        errors.add(msg);
    };
}
}),"[project]/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


// This regex will have fast negatives meaning valid identifiers may not pass
// this test. However this is only used during static generation to provide hints
// about why a page bailed out of some or all prerendering and we can use bracket notation
// for example while `ಠ_ಠ` is a valid identifier it's ok to print `searchParams['ಠ_ಠ']`
// even if this would have been fine too `searchParams.ಠ_ಠ`
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    describeHasCheckingStringProperty: null,
    describeStringPropertyAccess: null,
    wellKnownProperties: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    describeHasCheckingStringProperty: function() {
        return describeHasCheckingStringProperty;
    },
    describeStringPropertyAccess: function() {
        return describeStringPropertyAccess;
    },
    wellKnownProperties: function() {
        return wellKnownProperties;
    }
});
const isDefinitelyAValidIdentifier = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
function describeStringPropertyAccess(target, prop) {
    if (isDefinitelyAValidIdentifier.test(prop)) {
        return `\`${target}.${prop}\``;
    }
    return `\`${target}[${JSON.stringify(prop)}]\``;
}
function describeHasCheckingStringProperty(target, prop) {
    const stringifiedProp = JSON.stringify(prop);
    return `\`Reflect.has(${target}, ${stringifiedProp})\`, \`${stringifiedProp} in ${target}\`, or similar`;
}
const wellKnownProperties = new Set([
    'hasOwnProperty',
    'isPrototypeOf',
    'propertyIsEnumerable',
    'toString',
    'valueOf',
    'toLocaleString',
    // Promise prototype
    'then',
    'catch',
    'finally',
    // React Promise extension
    'status',
    // 'value',
    // 'error',
    // React introspection
    'displayName',
    '_debugInfo',
    // Common tested properties
    'toJSON',
    '$$typeof',
    '__esModule',
    // Tested by flight when checking for iterables
    '@@iterator'
]);
}),"[project]/src/components/FloatingActions.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FloatingActions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/site.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function FloatingActions() {
    _s();
    const [showTop, setShowTop] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FloatingActions.useEffect": ()=>{
            const onScroll = {
                "FloatingActions.useEffect.onScroll": ()=>setShowTop(window.scrollY > 600)
            }["FloatingActions.useEffect.onScroll"];
            onScroll();
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            return ({
                "FloatingActions.useEffect": ()=>window.removeEventListener("scroll", onScroll)
            })["FloatingActions.useEffect"];
        }
    }["FloatingActions.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "no-print fixed right-4.5 bottom-4.5 z-40 grid gap-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: `https://wa.me/${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].whatsapp}`,
                "aria-label": "Chat on WhatsApp",
                rel: "noopener noreferrer",
                target: "_blank",
                className: "grid h-12.5 w-12.5 place-items-center rounded-full bg-[#25D366] text-white shadow-card transition-transform hover:-translate-y-0.5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    name: "whatsapp",
                    className: "h-6 w-6"
                }, void 0, false, {
                    fileName: "[project]/src/components/FloatingActions.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/FloatingActions.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: `tel:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneHref}`,
                "aria-label": "Call us",
                className: "grid h-12.5 w-12.5 place-items-center rounded-full bg-orange text-white shadow-card transition-transform hover:-translate-y-0.5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    name: "phone",
                    className: "h-6 w-6"
                }, void 0, false, {
                    fileName: "[project]/src/components/FloatingActions.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/FloatingActions.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-label": "Back to top",
                onClick: ()=>window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    }),
                className: `grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-navy transition-all ${showTop ? "visible opacity-100" : "invisible opacity-0"}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    name: "arrowUp",
                    className: "h-5 w-5"
                }, void 0, false, {
                    fileName: "[project]/src/components/FloatingActions.tsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/FloatingActions.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/FloatingActions.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_s(FloatingActions, "4fP+p2ymIOQsAxbtEpYXJu40FKk=");
_c = FloatingActions;
var _c;
__turbopack_context__.k.register(_c, "FloatingActions");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Header.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Logo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Logo.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/services.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$industries$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/industries.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const nav = [
    {
        label: "Home",
        href: "/"
    },
    {
        label: "About",
        href: "/about"
    },
    {
        label: "Services",
        href: "/services",
        wide: true,
        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["services"].map((s)=>({
                label: s.title,
                href: `/services/${s.slug}`
            }))
    },
    {
        label: "Industries",
        href: "/industries",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$industries$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["industries"].map((i)=>({
                label: i.title,
                href: `/industries/${i.slug}`
            }))
    },
    {
        label: "Insights",
        href: "/insights"
    },
    {
        label: "Careers",
        href: "/careers"
    },
    {
        label: "Contact",
        href: "/contact"
    }
];
function Header() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [openGroup, setOpenGroup] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [stuck, setStuck] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Close the mobile menu on navigation.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            setOpen(false);
            setOpenGroup(null);
        }
    }["Header.useEffect"], [
        pathname
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            const onScroll = {
                "Header.useEffect.onScroll": ()=>setStuck(window.scrollY > 10)
            }["Header.useEffect.onScroll"];
            onScroll();
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            return ({
                "Header.useEffect": ()=>window.removeEventListener("scroll", onScroll)
            })["Header.useEffect"];
        }
    }["Header.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            document.body.style.overflow = open ? "hidden" : "";
            return ({
                "Header.useEffect": ()=>{
                    document.body.style.overflow = "";
                }
            })["Header.useEffect"];
        }
    }["Header.useEffect"], [
        open
    ]);
    const isActive = (href)=>href === "/" ? pathname === "/" : pathname.startsWith(href);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `sticky top-0 z-50 border-b border-line bg-white/96 backdrop-blur-md backdrop-saturate-150 transition-shadow ${stuck ? "shadow-soft" : ""}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap flex h-21 items-center justify-between gap-5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Logo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/src/components/Header.tsx",
                    lineNumber: 73,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Primary",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        id: "primary-menu",
                        className: `flex items-center gap-1 max-lg:fixed max-lg:inset-x-0 max-lg:top-21 max-lg:max-h-[calc(100vh-5.25rem)] max-lg:flex-col max-lg:items-stretch max-lg:gap-0 max-lg:overflow-y-auto max-lg:border-b max-lg:border-line max-lg:bg-white max-lg:px-5 max-lg:pt-3 max-lg:pb-6 max-lg:shadow-lift max-lg:transition-all ${open ? "max-lg:visible max-lg:translate-y-0 max-lg:opacity-100" : "max-lg:invisible max-lg:-translate-y-[110%] max-lg:opacity-0"}`,
                        children: nav.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "group relative max-lg:m-0",
                                children: item.children ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: item.href,
                                            onClick: (e)=>{
                                                // On narrow screens the first tap opens the submenu.
                                                if (window.matchMedia("(max-width: 1023px)").matches) {
                                                    e.preventDefault();
                                                    setOpenGroup((g)=>g === item.label ? null : item.label);
                                                }
                                            },
                                            className: `font-head flex items-center gap-1.5 border-b-2 px-3.5 py-2.5 text-[0.94rem] font-semibold transition-colors max-lg:justify-between max-lg:border-b max-lg:border-line max-lg:px-2.5 max-lg:py-3.5 ${isActive(item.href) ? "border-orange text-orange max-lg:border-line" : "border-transparent text-navy hover:border-orange hover:text-orange max-lg:border-line"}`,
                                            children: [
                                                item.label,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    name: "chevronDown",
                                                    className: "h-3 w-3 transition-transform lg:group-hover:rotate-180"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header.tsx",
                                                    lineNumber: 104,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header.tsx",
                                            lineNumber: 88,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: `rounded-brand border border-line bg-white p-2.5 lg:invisible lg:absolute lg:top-[calc(100%+10px)] lg:left-0 lg:translate-y-2 lg:opacity-0 lg:shadow-lift lg:transition-all lg:group-hover:visible lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-within:visible lg:focus-within:translate-y-0 lg:focus-within:opacity-100 ${item.wide ? "lg:w-[540px] lg:columns-2 lg:gap-2" : "lg:w-[280px]"} ${openGroup === item.label ? "max-lg:block" : "max-lg:hidden"} max-lg:rounded-none max-lg:border-0 max-lg:border-b max-lg:border-line max-lg:py-1 max-lg:pr-0 max-lg:pl-3.5 max-lg:shadow-none`,
                                            children: [
                                                item.children.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "break-inside-avoid",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            href: c.href,
                                                            className: "block rounded-lg px-3 py-2 text-[0.9rem] font-medium text-navy transition-colors hover:bg-surface-alt hover:text-orange",
                                                            children: c.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Header.tsx",
                                                            lineNumber: 118,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, c.href, false, {
                                                        fileName: "[project]/src/components/Header.tsx",
                                                        lineNumber: 117,
                                                        columnNumber: 25
                                                    }, this)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "break-inside-avoid",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: item.href,
                                                        className: "block rounded-lg px-3 py-2 text-[0.9rem] font-semibold text-orange hover:bg-surface-alt",
                                                        children: [
                                                            "View all ",
                                                            item.label.toLowerCase(),
                                                            " →"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Header.tsx",
                                                        lineNumber: 127,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header.tsx",
                                                    lineNumber: 126,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header.tsx",
                                            lineNumber: 109,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 87,
                                    columnNumber: 19
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    className: `font-head flex items-center border-b-2 px-3.5 py-2.5 text-[0.94rem] font-semibold transition-colors max-lg:border-b max-lg:border-line max-lg:px-2.5 max-lg:py-3.5 ${isActive(item.href) ? "border-orange text-orange max-lg:border-line" : "border-transparent text-navy hover:border-orange hover:text-orange max-lg:border-line"}`,
                                    children: item.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 137,
                                    columnNumber: 19
                                }, this)
                            }, item.href, false, {
                                fileName: "[project]/src/components/Header.tsx",
                                lineNumber: 85,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.tsx",
                        lineNumber: 76,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/Header.tsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex shrink-0 items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/contact",
                            className: "btn btn-primary max-lg:hidden",
                            children: [
                                "Get a Quote ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: "arrowRight"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 155,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 154,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            "aria-label": "Menu",
                            "aria-expanded": open,
                            "aria-controls": "primary-menu",
                            onClick: ()=>setOpen((v)=>!v),
                            className: "hidden h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-[10px] border border-line bg-white max-lg:flex",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `block h-0.5 w-5 bg-navy transition-transform duration-200 ${open ? "translate-y-[7px] rotate-45" : ""}`
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 165,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `block h-0.5 w-5 bg-navy transition-opacity duration-200 ${open ? "opacity-0" : ""}`
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 170,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `block h-0.5 w-5 bg-navy transition-transform duration-200 ${open ? "-translate-y-[7px] -rotate-45" : ""}`
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 175,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 157,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Header.tsx",
                    lineNumber: 153,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Header.tsx",
            lineNumber: 72,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Header.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
_s(Header, "G9688v44TVA80USgxz34QFEHPhQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = Header;
var _c;
__turbopack_context__.k.register(_c, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Icon.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


/** Icon set. Paths are our own authored markup, inlined as raw SVG. */ __turbopack_context__.s([
    "default",
    ()=>Icon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const paths = {
    plane: "<path d=\"M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 1 0-3-3L13 8 4.8 6.2a.5.5 0 0 0-.5.8l3.2 4-2 2H3l-1 1 3 1.5L6.5 19l1-1v-2.5l2-2 4 3.2a.5.5 0 0 0 .8-.5Z\"/>",
    warehouse: "<path d=\"M3 21V8.5L12 4l9 4.5V21\"/><path d=\"M3 21h18\"/><path d=\"M7 21v-7h10v7\"/><path d=\"M7 17.5h10\"/>",
    truck: "<path d=\"M2 16V6.5a.5.5 0 0 1 .5-.5H15v10\"/><path d=\"M15 9h3.6a1 1 0 0 1 .8.4l2.4 3.2a1 1 0 0 1 .2.6V16\"/><path d=\"M2 16h1.5\"/><path d=\"M10.5 16h5\"/><path d=\"M20.5 16H22\"/><circle cx=\"6.5\" cy=\"17.5\" r=\"2\"/><circle cx=\"18\" cy=\"17.5\" r=\"2\"/>",
    snowflake: "<path d=\"M12 2v20\"/><path d=\"m4.9 6.5 14.2 11\"/><path d=\"m19.1 6.5-14.2 11\"/><path d=\"m9 4 3 2.5L15 4\"/><path d=\"m9 20 3-2.5 3 2.5\"/><path d=\"m3.1 9.4 1 3.1-2.6 2\"/><path d=\"m20.9 9.4-1 3.1 2.6 2\"/>",
    package: "<path d=\"M21 8.5v7a1 1 0 0 1-.5.9l-8 4.3a1 1 0 0 1-1 0l-8-4.3a1 1 0 0 1-.5-.9v-7a1 1 0 0 1 .5-.9l8-4.3a1 1 0 0 1 1 0l8 4.3a1 1 0 0 1 .5.9Z\"/><path d=\"m3.3 8 8.7 4.6L20.7 8\"/><path d=\"M12 12.6V21\"/><path d=\"m7.5 5.3 8.7 4.6\"/>",
    refresh: "<path d=\"M21 12a9 9 0 0 1-15.5 6.2\"/><path d=\"M3 12a9 9 0 0 1 15.5-6.2\"/><path d=\"M18.5 2.5v3.5H15\"/><path d=\"M5.5 21.5V18H9\"/>",
    cart: "<circle cx=\"9.5\" cy=\"20\" r=\"1.4\"/><circle cx=\"18\" cy=\"20\" r=\"1.4\"/><path d=\"M2 3h2.2a1 1 0 0 1 1 .8L7.6 15a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8l1.6-7.4H6\"/>",
    users: "<path d=\"M16.5 20v-1.8a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 18.2V20\"/><circle cx=\"9.7\" cy=\"7.6\" r=\"3.6\"/><path d=\"M21 20v-1.8a3.6 3.6 0 0 0-2.7-3.5\"/><path d=\"M15.5 4.2a3.6 3.6 0 0 1 0 7\"/>",
    droplet: "<path d=\"M12 2.8s6 6.1 6 10.2a6 6 0 1 1-12 0C6 8.9 12 2.8 12 2.8Z\"/><path d=\"M9.3 14.4a2.9 2.9 0 0 0 2.7 2.8\"/>",
    atm: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2.5\"/><path d=\"M3 9h18\"/><path d=\"M7 13h4\"/><path d=\"M7 16.5h7\"/><circle cx=\"17\" cy=\"15\" r=\"1.3\"/>",
    bank: "<path d=\"M3 10h18\"/><path d=\"m12 3 9 5H3l9-5Z\"/><path d=\"M5.5 10v7\"/><path d=\"M10 10v7\"/><path d=\"M14 10v7\"/><path d=\"M18.5 10v7\"/><path d=\"M3 20.5h18\"/>",
    pill: "<path d=\"M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7Z\"/><path d=\"m7 7 7 7\"/>",
    bottle: "<path d=\"M10 2.5h4v3a3 3 0 0 0 .7 2l.9 1.1a4 4 0 0 1 .9 2.5v8.4a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-8.4a4 4 0 0 1 .9-2.5l.9-1.1a3 3 0 0 0 .7-2Z\"/><path d=\"M8.5 13.5h7\"/>",
    box: "<path d=\"M20.5 8.3v7.4a1.5 1.5 0 0 1-.8 1.3l-6.9 3.8a1.5 1.5 0 0 1-1.6 0l-6.9-3.8a1.5 1.5 0 0 1-.8-1.3V8.3a1.5 1.5 0 0 1 .8-1.3l6.9-3.8a1.5 1.5 0 0 1 1.6 0l6.9 3.8a1.5 1.5 0 0 1 .8 1.3Z\"/><path d=\"m3.6 7.3 8.4 4.6 8.4-4.6\"/><path d=\"M12 21.2v-9.3\"/>",
    flame: "<path d=\"M12 22a6.5 6.5 0 0 0 6.5-6.5c0-4.5-5-6.3-4.2-11.5-3 1.4-5.4 4.6-5.4 7.6 0 1.4-1.2 2-1.9 1.2A4 4 0 0 1 6.4 10a7.7 7.7 0 0 0-.9 5.5A6.5 6.5 0 0 0 12 22Z\"/>",
    gear: "<circle cx=\"12\" cy=\"12\" r=\"3.2\"/><path d=\"M19.5 12a7.6 7.6 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7.4 7.4 0 0 0-2.1-1.2L14.6 3H9.4l-.4 2.7a7.4 7.4 0 0 0-2.1 1.2l-2.3-1-2 3.4 2 1.5a7.6 7.6 0 0 0 0 2.4l-2 1.5 2 3.4 2.3-1a7.4 7.4 0 0 0 2.1 1.2l.4 2.7h5.2l.4-2.7a7.4 7.4 0 0 0 2.1-1.2l2.3 1 2-3.4-2-1.5c.07-.4.1-.8.1-1.2Z\"/>",
    leaf: "<path d=\"M4 20c0-8 5-14 16-14 0 10-6 14-12 14a8 8 0 0 1-4 0Z\"/><path d=\"M4 20c2-5 6-9 11-11\"/>",
    chain: "<path d=\"M9.5 14.5a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.3 1.3\"/><path d=\"M14.5 9.5a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.3-1.3\"/>",
    phone: "<path d=\"M21 16.9v2.6a1.6 1.6 0 0 1-1.8 1.6 17.4 17.4 0 0 1-7.6-2.7 17.1 17.1 0 0 1-5.3-5.3A17.4 17.4 0 0 1 3.6 5.4 1.6 1.6 0 0 1 5.2 3.6h2.6a1.6 1.6 0 0 1 1.6 1.4c.1 1 .3 1.9.6 2.8a1.6 1.6 0 0 1-.4 1.7L8.5 10.6a14 14 0 0 0 5 5l1.1-1.1a1.6 1.6 0 0 1 1.7-.4c.9.3 1.8.5 2.8.6a1.6 1.6 0 0 1 1.4 1.6Z\"/>",
    mail: "<rect x=\"2.5\" y=\"4.5\" width=\"19\" height=\"15\" rx=\"2\"/><path d=\"m3 6.5 8.1 5.7a1.5 1.5 0 0 0 1.8 0L21 6.5\"/>",
    pin: "<path d=\"M20 10.5c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10.2\" r=\"2.9\"/>",
    clock: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5.3l3.3 2\"/>",
    check: "<path d=\"m4.5 12.5 5 5 10-11\"/>",
    arrowRight: "<path d=\"M4 12h15.5\"/><path d=\"m13 5.5 6.5 6.5-6.5 6.5\"/>",
    arrowUp: "<path d=\"M12 20V4.5\"/><path d=\"m5.5 11 6.5-6.5 6.5 6.5\"/>",
    chevronDown: "<path d=\"m6 9.5 6 6 6-6\"/>",
    shield: "<path d=\"M12 22s8-3.5 8-10V5.7l-8-3-8 3V12c0 6.5 8 10 8 10Z\"/><path d=\"m8.8 12 2.3 2.3 4.1-4.6\"/>",
    globe: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3.2 9.5h17.6\"/><path d=\"M3.2 14.5h17.6\"/><path d=\"M12 3a15 15 0 0 1 0 18\"/><path d=\"M12 3a15 15 0 0 0 0 18\"/>",
    target: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\"/>",
    layers: "<path d=\"m12 2.8 9 4.7-9 4.7-9-4.7 9-4.7Z\"/><path d=\"m3 12.5 9 4.7 9-4.7\"/><path d=\"m3 17 9 4.7 9-4.7\"/>",
    route: "<circle cx=\"6\" cy=\"19\" r=\"2.5\"/><circle cx=\"18\" cy=\"5\" r=\"2.5\"/><path d=\"M15.5 5H9.2A3.2 3.2 0 0 0 9.2 11.4h5.6A3.2 3.2 0 0 1 14.8 17.8H8.5\"/>",
    headset: "<path d=\"M4 14v-2a8 8 0 0 1 16 0v2\"/><path d=\"M4 14a2.5 2.5 0 0 1 2.5 2.5v1A2.5 2.5 0 0 1 4 20Z\"/><path d=\"M20 14a2.5 2.5 0 0 0-2.5 2.5v1A2.5 2.5 0 0 0 20 20Z\"/>",
    award: "<circle cx=\"12\" cy=\"9\" r=\"5.5\"/><path d=\"m8.5 13.8-1.3 7.4 4.8-2.6 4.8 2.6-1.3-7.4\"/>",
    search: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m16.5 16.5 4 4\"/>",
    briefcase: "<rect x=\"2.5\" y=\"7\" width=\"19\" height=\"13\" rx=\"2\"/><path d=\"M8.5 7V5.2a1.7 1.7 0 0 1 1.7-1.7h3.6a1.7 1.7 0 0 1 1.7 1.7V7\"/><path d=\"M2.5 12.5h19\"/>",
    whatsapp: "<path d=\"M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.6 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a14.6 14.6 0 0 1-6.3-5.6c-.5-.8-.8-1.7-.8-2.6 0-1 .5-1.5.7-1.7a.8.8 0 0 1 .6-.3h.4c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6a9.5 9.5 0 0 0 4 3.5c.3.1.5.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.3.4.5a2 2 0 0 1-.1.8Z\" fill=\"currentColor\" stroke=\"none\"/>",
    linkedin: "<path d=\"M4.5 9h3v11h-3Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"6\" cy=\"5.5\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M10.5 9h2.9v1.5a3.2 3.2 0 0 1 2.9-1.6c2.5 0 4.2 1.6 4.2 4.7V20h-3v-5.7c0-1.5-.6-2.4-1.9-2.4s-2.1.9-2.1 2.4V20h-3Z\" fill=\"currentColor\" stroke=\"none\"/>",
    facebook: "<path d=\"M14.5 8.5V6.9c0-.8.3-1.2 1.2-1.2h1.6V2.6h-2.7c-3 0-4.1 1.8-4.1 4.1v1.8H8.2v3.2h2.3V21h4v-9.3h2.6l.4-3.2Z\" fill=\"currentColor\" stroke=\"none\"/>",
    factory: "<path d=\"M3 21V10.5l6 3.5V10.5l6 3.5V4.5h5V21\"/><path d=\"M2 21h20\"/><path d=\"M6 17.5h2\"/><path d=\"M11 17.5h2\"/><path d=\"M16.5 17.5h2\"/>",
    chip: "<rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"1.6\"/><rect x=\"10\" y=\"10\" width=\"4\" height=\"4\" rx=\"0.6\"/><path d=\"M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4\"/>",
    crane: "<path d=\"M5 21V9\"/><path d=\"M19 21V9\"/><path d=\"M3 9h18\"/><path d=\"M5 12.5h2.5\"/><path d=\"M16.5 12.5H19\"/><path d=\"M12 9v3\"/><rect x=\"8.5\" y=\"12\" width=\"7\" height=\"4.5\" rx=\"0.6\"/><path d=\"M2 21h20\"/>",
    instagram: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.4\" cy=\"6.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>"
};
function Icon({ name, className = "h-5 w-5" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.7,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        className: className,
        dangerouslySetInnerHTML: {
            __html: paths[name]
        }
    }, void 0, false, {
        fileName: "[project]/src/components/Icon.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_c = Icon;
var _c;
__turbopack_context__.k.register(_c, "Icon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Logo.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LogoMark",
    ()=>LogoMark,
    "default",
    ()=>Logo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/site.ts [app-client] (ecmascript)");
;
;
;
function LogoMark({ className = "h-9 w-9", innerFill = "#0B0F34" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 100 100",
        className: className,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M50 4 L98 96 L74 96 L50 48 L26 96 L2 96 Z",
                fill: "#E85308"
            }, void 0, false, {
                fileName: "[project]/src/components/Logo.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M50 62 L64 96 L36 96 Z",
                fill: innerFill
            }, void 0, false, {
                fileName: "[project]/src/components/Logo.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Logo.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = LogoMark;
function Logo({ light = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: "/",
        className: "flex shrink-0 items-center gap-2.5",
        "aria-label": `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].name}: ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].tagline}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LogoMark, {
                innerFill: light ? "#FFFFFF" : "#0B0F34"
            }, void 0, false, {
                fileName: "[project]/src/components/Logo.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "flex flex-col leading-none",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `font-head text-[1.3rem] font-extrabold tracking-[0.1em] uppercase ${light ? "text-white" : "text-navy"}`,
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].name
                    }, void 0, false, {
                        fileName: "[project]/src/components/Logo.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `mt-1 font-head text-[0.53rem] font-semibold tracking-[0.145em] uppercase ${light ? "text-amber" : "text-muted"}`,
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].tagline
                    }, void 0, false, {
                        fileName: "[project]/src/components/Logo.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Logo.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Logo.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_c1 = Logo;
var _c, _c1;
__turbopack_context__.k.register(_c, "LogoMark");
__turbopack_context__.k.register(_c1, "Logo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/content/industries.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getIndustry",
    ()=>getIndustry,
    "industries",
    ()=>industries
]);
const industries = [
    {
        slug: "bfsi",
        title: "BFSI",
        fullTitle: "Banking, Financial Services & Insurance",
        icon: "bank",
        teaser: "Secure document, asset and ATM movement for banks, NBFCs and insurers.",
        heroSub: "Movement of sensitive documents and high-value banking assets, with the custody trail that auditors and regulators expect.",
        intro: [
            "Banking logistics is judged on two things: did it arrive on time, and can you prove where it was at every point in between. Cheque books, KYC files, policy documents, cards and ATM hardware all carry custody and confidentiality obligations that ordinary freight does not.",
            "Annantha supports banks, NBFCs, insurers and their service partners with secure movement, scheduled branch distribution and specialised ATM handling, documented to a standard that survives an audit."
        ],
        challenges: [
            "Confidential documents moving between branches, vendors and customers",
            "High-value assets with strict chain-of-custody requirements",
            "Branch networks spread across tier-2 and tier-3 locations",
            "Audit and regulatory scrutiny of custody and timelines",
            "Time-bound distribution with no tolerance for silent delays"
        ],
        how: [
            [
                "Secure, documented movement",
                "Sealed handling with serial and reference-level custody records, signed at every handover, so the trail reconstructs cleanly during an audit."
            ],
            [
                "Branch network distribution",
                "Scheduled distribution to branch networks including smaller locations, with delivery confirmation back to the central team."
            ],
            [
                "ATM and asset handling",
                "Site-surveyed ATM shifting and installation support with specialised equipment and escorted movement."
            ],
            [
                "Vendor oversight",
                "Compliance tracking and performance measurement across the logistics vendors in your network."
            ]
        ],
        services: [
            "atm-movement",
            "courier-express",
            "vendor-management",
            "procurement"
        ]
    },
    {
        slug: "pharma-healthcare",
        title: "Pharmaceuticals & Healthcare",
        fullTitle: "Pharmaceuticals & Healthcare",
        icon: "pill",
        teaser: "Temperature-controlled, traceable movement for medicines, devices and diagnostics.",
        heroSub: "Cold chain integrity, batch traceability and recall readiness for products where a logistics failure is a patient-safety failure.",
        intro: [
            "Pharmaceutical logistics carries a burden other sectors do not: the consequence of getting it wrong is not a cost line, it is a patient. Temperature excursions, broken traceability and slow recalls all translate directly into risk.",
            "Annantha moves and stores pharmaceutical and healthcare products with continuous temperature monitoring, batch-level traceability and documentation built for audit and recall from the outset."
        ],
        challenges: [
            "Unbroken temperature control across long and difficult routes",
            "Batch and expiry traceability through every handling point",
            "Regulatory documentation and audit readiness",
            "Rapid, provable recall execution",
            "Distribution to hospitals, chemists and institutional buyers"
        ],
        how: [
            [
                "Validated cold chain",
                "Pre-cooled reefer movement and temperature-controlled storage with continuous data-logger records supplied per consignment."
            ],
            [
                "Batch-level traceability",
                "Batch, lot and expiry tracked through receipt, storage and dispatch, with FEFO picking where required."
            ],
            [
                "Recall execution",
                "Affected stock located from batch references, recovered and reconciled against original despatch records."
            ],
            [
                "Institutional distribution",
                "Delivery to hospitals, distributors and chemists including appointment-based and documentation-heavy destinations."
            ]
        ],
        services: [
            "cold-chain",
            "warehousing",
            "reverse-logistics",
            "courier-express"
        ]
    },
    {
        slug: "alcobev",
        title: "Alcobev",
        fullTitle: "Alcoholic Beverages (Alcobev)",
        icon: "bottle",
        teaser: "Permit-compliant, excise-aware movement and storage of alcoholic beverages.",
        heroSub: "Movement where the paperwork is as regulated as the product, handled by people who know the state-by-state rules.",
        intro: [
            "Alcobev logistics fails on documentation far more often than on handling. Permits, excise formalities and state-specific rules change at every border, and a consignment held at a check post is both a cost and a compliance event.",
            "Annantha handles alcoholic beverage movement and storage with permit-aware planning, careful fragile-goods handling and the documentation discipline the category demands."
        ],
        challenges: [
            "State-specific permits, excise formalities and route restrictions",
            "Fragile, high-value glass packaging vulnerable to in-transit damage",
            "Seasonal demand peaks around festivals and year-end",
            "Secure storage with controlled access and accurate stock records",
            "Check-post delays with direct commercial consequences"
        ],
        how: [
            [
                "Permit-aware route planning",
                "Movements planned around state requirements and route restrictions, with documentation prepared and verified before dispatch."
            ],
            [
                "Damage-controlled handling",
                "Load planning, stacking discipline and securing designed for glass packaging, with damage recorded at receipt."
            ],
            [
                "Secure, accurate storage",
                "Controlled-access storage with location-wise stock control and regular cycle counts."
            ],
            [
                "Peak season capacity",
                "Capacity planned ahead of festive and year-end peaks rather than bid for on the spot market."
            ]
        ],
        services: [
            "transportation-distribution",
            "warehousing",
            "cold-chain",
            "vendor-management"
        ]
    },
    {
        slug: "fmcg",
        title: "FMCG",
        fullTitle: "Fast-Moving Consumer Goods",
        icon: "box",
        teaser: "High-velocity distribution, warehousing and returns across the FMCG channel.",
        heroSub: "Volume, velocity and tight delivery windows, handled across modern trade, general trade and e-commerce.",
        intro: [
            "FMCG supply chains are judged on availability. Stock sitting in the wrong warehouse is as damaging as stock that never arrived, and in a category running on thin margins, every avoidable handling cost matters.",
            "Annantha supports FMCG brands and distributors with multi-city warehousing, scheduled distribution across channels, and a returns flow that recovers value rather than absorbing it."
        ],
        challenges: [
            "High volume and high SKU count with short shelf life on some lines",
            "Multiple channels (modern trade, general trade, e-commerce) with different requirements",
            "Appointment-based delivery into organised retail docks",
            "Promotional spikes and seasonal demand swings",
            "Near-expiry and damaged stock returning through the channel"
        ],
        how: [
            [
                "Multi-city warehousing",
                "Stock positioned close to demand with accurate, location-wise inventory control and regular cycle counts."
            ],
            [
                "Channel-aware distribution",
                "Routing and documentation adapted to modern trade appointments, general trade routes and e-commerce fulfilment."
            ],
            [
                "Promotional handling",
                "Kitting, bundling, labelling and MRP stickering handled at the warehouse ahead of promotional dispatch."
            ],
            [
                "Returns recovery",
                "Near-expiry and damaged returns graded and dispositioned so sellable stock goes back quickly."
            ]
        ],
        services: [
            "warehousing",
            "transportation-distribution",
            "reverse-logistics",
            "cold-chain"
        ]
    },
    {
        slug: "oil-gas",
        title: "Oil & Gas",
        fullTitle: "Oil, Gas & Energy",
        icon: "flame",
        teaser: "Compliant movement of packed products, equipment and project cargo for energy operations.",
        heroSub: "Specialised handling for a sector where safety compliance, remote sites and project timelines all have to be met at once.",
        intro: [
            "Energy sector logistics mixes two very different problems: routine replenishment of packed products to a wide network, and one-off project cargo into sites with difficult access and unforgiving schedules.",
            "Annantha supports both: lubricant and packed-product distribution, equipment and spares movement, and procurement for operations that cannot afford an open requirement."
        ],
        challenges: [
            "Safety and dangerous-goods compliance across the movement",
            "Remote and access-constrained delivery sites",
            "Over-dimensional and heavy equipment movement",
            "Project schedules where a late delivery stops work",
            "Wide supplier base requiring consolidated purchasing"
        ],
        how: [
            [
                "Compliant packed-product movement",
                "Lubricants and allied products moved with correct segregation, stacking and dangerous-goods documentation."
            ],
            [
                "Project and ODC cargo",
                "Over-dimensional and heavy movements planned with route survey, permits and specialised equipment."
            ],
            [
                "Remote site delivery",
                "Delivery into access-constrained and remote locations with coordination against site working windows."
            ],
            [
                "Consolidated procurement",
                "Multi-supplier sourcing and consolidated inbound movement to reduce both cost and administrative load."
            ]
        ],
        services: [
            "lubricant-logistics",
            "freight-forwarding",
            "specialised-cargo-handling",
            "procurement"
        ]
    },
    {
        slug: "ecommerce-retail",
        title: "E-commerce & Retail",
        fullTitle: "E-commerce & Retail",
        icon: "cart",
        teaser: "Fulfilment, last-mile delivery and high-volume returns for online and offline retail.",
        heroSub: "Order-level accuracy at parcel volumes, with a returns flow that does not quietly erode the margin.",
        intro: [
            "Online retail inverts the traditional logistics problem: thousands of small shipments to individual addresses, each one visible to the customer, and a return rate that can reach double digits on some categories.",
            "Annantha handles storage, pick-pack fulfilment, last-mile delivery and the full returns cycle, with reconciliation that lets you see what the channel is really costing."
        ],
        challenges: [
            "High order volume with order-level accuracy expectations",
            "Fast delivery promises across a wide geography",
            "Return rates that can reach double digits by category",
            "Cash-on-delivery collection and reconciliation",
            "Demand spikes around sale events"
        ],
        how: [
            [
                "Fulfilment operations",
                "Receipt, binning, picking, packing and dispatch run to order-level accuracy with stock visibility."
            ],
            [
                "Last-mile delivery",
                "Parcel delivery across the network with status visibility, re-attempt handling and digital proof of delivery."
            ],
            [
                "Returns at scale",
                "Customer pickup, inspection, grading and return-to-stock, with reconciliation against the original order."
            ],
            [
                "COD handling",
                "Collection with remittance on an agreed cycle and a reconciliation statement your finance team can match."
            ]
        ],
        services: [
            "warehousing",
            "courier-express",
            "reverse-logistics",
            "transportation-distribution"
        ]
    },
    {
        slug: "automotive-engineering",
        title: "Automotive & Engineering",
        fullTitle: "Automotive, Auto Components & Engineering",
        icon: "gear",
        teaser: "Inbound-to-line, spares distribution and project movement for manufacturing.",
        heroSub: "Schedule-driven movement for plants where a missing component stops a line, and a spares network that keeps vehicles running.",
        intro: [
            "Automotive and engineering logistics runs to a schedule set by production, not by transport. Inbound material has to arrive in sequence, aftermarket spares have to reach a wide dealer network, and a stopped line costs more per hour than the entire freight budget for the month.",
            "Annantha runs scheduled inbound movement, milk-run collection from supplier clusters, spares distribution and the urgent express that keeps a line-down situation short."
        ],
        challenges: [
            "Production schedules that leave no room for late inbound material",
            "Supplier clusters requiring scheduled milk-run collection",
            "Wide aftermarket and dealer distribution networks",
            "Heavy, oversized and oddly shaped components",
            "Line-down emergencies needing same-day movement"
        ],
        how: [
            [
                "Scheduled inbound",
                "Milk-run collection from supplier clusters delivered to plant windows, with deviation flagged before it affects the line."
            ],
            [
                "Spares distribution",
                "Dealer and aftermarket network replenishment on scheduled routes with stock held close to demand."
            ],
            [
                "Emergency express",
                "Same-day and time-definite movement for line-down and critical spare requirements."
            ],
            [
                "Heavy and ODC movement",
                "Oversized component movement with appropriate vehicles, permits and route planning."
            ]
        ],
        services: [
            "transportation-distribution",
            "specialised-cargo-handling",
            "procurement",
            "warehousing"
        ]
    },
    {
        slug: "manufacturing-industrial",
        title: "Manufacturing & Industrial",
        fullTitle: "Manufacturing & Industrial",
        icon: "factory",
        teaser: "Inbound raw material, plant-to-plant movement and finished-goods despatch on a production clock.",
        heroSub: "Logistics measured against the line, not against a transit average: material in when the plan needs it, finished goods out before the yard fills.",
        intro: [
            "Manufacturing logistics is judged by a single number nobody writes on a rate card: whether the line kept running. An inbound consignment that lands a day late does not cost a day of freight, it costs a shift of capacity, and the recovery usually involves an air freight bill that dwarfs whatever the delay saved.",
            "Annantha supports manufacturers on both sides of the plant: scheduled inbound from suppliers, inter-plant and job-work movement, and finished-goods despatch to distributors, dealers and institutional buyers. Where the movement is oversized or sensitive, it is planned as specialised cargo rather than squeezed into a standard load."
        ],
        challenges: [
            "Inbound material tied to a production schedule with little float",
            "Supplier bases spread across clusters, states and import routes",
            "Inter-plant, job-work and subcontractor movement to reconcile",
            "Over-dimensional machinery and equipment with permit requirements",
            "Finished-goods despatch competing for the same yard and manpower"
        ],
        how: [
            [
                "Inbound to the production plan",
                "Milk runs and scheduled pickups from your supplier cluster, sequenced to the production plan rather than to whichever vehicle is free, with exceptions flagged before the line is affected."
            ],
            [
                "Inter-plant and job-work movement",
                "Movement between units and subcontractors tracked against challans, so material out and material back reconcile without a month-end hunt."
            ],
            [
                "Plant equipment and ODC moves",
                "Site-surveyed movement of machinery and over-dimensional loads, with permits, lifting arrangements and access confirmed before the vehicle is scheduled."
            ],
            [
                "Finished-goods distribution",
                "Despatch planning and multi-drop distribution to dealers, distributors and institutional buyers, with proof of delivery returned against each invoice."
            ]
        ],
        services: [
            "specialised-cargo-handling",
            "transportation-distribution",
            "warehousing",
            "procurement"
        ]
    },
    {
        slug: "electronics-technology",
        title: "Electronics & Technology",
        fullTitle: "Electronics & Technology",
        icon: "chip",
        teaser: "High-value, fragile and serial-tracked movement for devices, components and IT hardware.",
        heroSub: "Cargo where the value per kilo is high, the handling tolerance is low, and every unit has a serial number somebody will ask about.",
        intro: [
            "Electronics logistics concentrates risk into small, expensive boxes. Static, moisture, vibration and a single careless drop all write off stock that a general carrier would treat as another carton, and the loss is rarely visible until the customer opens it.",
            "Annantha handles electronics and IT hardware with ESD-aware packing, serial-level tracking and a documented condition record at every transfer, across new despatch, deployment to sites, and the repair and return flows that most providers treat as an afterthought."
        ],
        challenges: [
            "High value per consignment, with pilferage and damage exposure",
            "Static, moisture and vibration sensitivity in transit and storage",
            "Serial and IMEI-level tracking demanded by finance and warranty teams",
            "Short product cycles that turn slow stock into written-down stock",
            "Heavy repair, replacement and return volumes running against the forward flow"
        ],
        how: [
            [
                "Protective handling",
                "ESD-aware packing, moisture barriers and cushioned, braced loading for sensitive boards, devices and instruments, with impact indicators where the cargo justifies them."
            ],
            [
                "Serial-level traceability",
                "Serial, IMEI or asset tags captured at receipt, storage and despatch, so warranty, finance and audit queries resolve from the record instead of from memory."
            ],
            [
                "Secure, insured movement",
                "Sealed handling, escorted movement where value requires it, and a signed, photographed handover at each transfer point."
            ],
            [
                "Returns and repair flows",
                "Collection, grading, routing to repair and redeployment or disposal, with each unit tracked through the loop rather than disappearing into it."
            ]
        ],
        services: [
            "courier-express",
            "reverse-logistics",
            "warehousing",
            "specialised-cargo-handling"
        ]
    },
    {
        slug: "agri-food",
        title: "Agriculture & Food",
        fullTitle: "Agriculture & Food Processing",
        icon: "leaf",
        teaser: "Cold chain and bulk movement for perishables, processed food and agri commodities.",
        heroSub: "Moving product that is losing shelf life from the moment it is harvested, with the temperature chain and the speed to match.",
        intro: [
            "Agricultural and food logistics is a race against spoilage. Every hour at an incorrect temperature, every extra handling point and every delay at a loading dock converts directly into reduced shelf life and rejected consignments.",
            "Annantha supports the sector with temperature-controlled storage and transport, bulk commodity movement and distribution to processors, institutional buyers and the retail channel."
        ],
        challenges: [
            "Perishable product with short and shrinking shelf life",
            "Seasonal harvest peaks concentrating volume into short windows",
            "Temperature-sensitive handling across long rural-to-urban routes",
            "Bulk commodity movement alongside packed finished goods",
            "Quality rejection risk at the receiving end"
        ],
        how: [
            [
                "Temperature-controlled movement",
                "Pre-cooled reefer transport and chilled or frozen storage with continuous monitoring and per-consignment records."
            ],
            [
                "Harvest peak capacity",
                "Capacity committed ahead of seasonal peaks so volume is not left waiting for a vehicle at the worst possible time."
            ],
            [
                "Bulk and packed handling",
                "Both bulk commodity movement and packed finished-goods distribution through the same coordinated network."
            ],
            [
                "Channel delivery",
                "Delivery into processors, institutional buyers, modern trade and distributors with documentation prepared for each."
            ]
        ],
        services: [
            "cold-chain",
            "transportation-distribution",
            "warehousing",
            "freight-forwarding"
        ]
    }
];
const getIndustry = (slug)=>industries.find((i)=>i.slug === slug);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/content/services.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getService",
    ()=>getService,
    "services",
    ()=>services
]);
const services = [
    {
        slug: "freight-forwarding",
        title: "Freight Forwarding",
        icon: "plane",
        teaser: "Air, ocean, road and rail freight with customs clearance and door-to-door documentation.",
        heroSub: "Move cargo across borders and across the country on the mode that fits your cost and transit window, with the paperwork handled for you.",
        intro: [
            "Freight forwarding is where most supply chains quietly lose money: the wrong mode, an avoidable demurrage charge, a document rejected at the port. Annantha manages the whole movement as one job (booking, consolidation, customs, carriage and final delivery) so you deal with one coordinator instead of four intermediaries.",
            "We are mode-neutral by design. If sea freight saves you 40% and your stock cover allows it, we will say so. If an urgent line-down situation needs air charter, we will arrange it the same day. The recommendation follows your commercial need, not a carrier commission."
        ],
        capabilities: [
            "Air freight: express, standard and charter",
            "Ocean freight: FCL, LCL and break-bulk",
            "Road and rail freight across India",
            "Customs clearance and documentation",
            "Cargo insurance arrangement",
            "Multi-modal and consolidated movements",
            "Port handling, CFS and ICD coordination",
            "Door-to-door and door-to-port options"
        ],
        sections: [
            {
                heading: "Mode selection that is actually costed",
                paras: [
                    "Every quotation we issue compares the realistic options side by side on landed cost, transit time and risk, rather than returning a single number. For a Jaipur exporter shipping to the Gulf, that might mean weighing an LCL consolidation against a part-charter airfreight slot during peak season.",
                    "Where volumes justify it, we consolidate shipments from multiple suppliers into a single container, which typically removes a meaningful share of per-shipment handling cost."
                ]
            },
            {
                heading: "Documentation handled end to end",
                paras: [
                    "Commercial invoice, packing list, bill of lading or airway bill, certificate of origin, e-way bill and the relevant customs filings are prepared and checked before cargo moves. Document errors are the single most common cause of cargo sitting at a port, and they are entirely preventable.",
                    "You receive a complete document pack per shipment for your own records and audits."
                ]
            }
        ],
        specs: [
            [
                "Modes",
                "Air, ocean, road, rail and multi-modal"
            ],
            [
                "Shipment types",
                "FCL, LCL, break-bulk, consolidated, charter"
            ],
            [
                "Coverage",
                "Pan-India, with international origin/destination handling"
            ],
            [
                "Customs",
                "Clearance and documentation included"
            ],
            [
                "Tracking",
                "Milestone updates from booking to proof of delivery"
            ]
        ],
        faqs: [
            [
                "Do you handle customs clearance yourself?",
                "Yes. Customs documentation and clearance are part of the forwarding scope, so you are not left coordinating separately with a CHA."
            ],
            [
                "Can you consolidate shipments from several of our suppliers?",
                "We do this routinely. Cargo is collected from each supplier, consolidated at our facility, and moved as a single shipment, which reduces both freight and handling cost."
            ],
            [
                "What happens if a shipment is delayed at port?",
                "Your coordinator flags it with the reason and a revised ETA, and we work the exception (re-booking, priority clearance or alternate routing) rather than waiting for you to chase."
            ]
        ],
        industries: [
            "manufacturing-industrial",
            "electronics-technology",
            "oil-gas",
            "fmcg"
        ]
    },
    {
        slug: "warehousing",
        title: "Warehousing Solutions",
        icon: "warehouse",
        teaser: "Secure short and long-term storage with real inventory discipline and multi-city space.",
        heroSub: "Storage that behaves like a working part of your supply chain, not a room where stock goes missing.",
        intro: [
            "A warehouse is only useful if you can trust the number on the screen. Annantha runs storage with proper inbound checks, location-wise putaway, cycle counts and documented dispatch, so stock on paper matches stock on the floor, and your team stops making decisions on bad data.",
            "We offer both dedicated space for steady volumes and shared, pay-for-what-you-use space for businesses with seasonal peaks. For most growing companies, starting shared and converting to dedicated once volumes stabilise is the cheaper path."
        ],
        capabilities: [
            "Short-term and long-term storage",
            "Dedicated and shared (multi-client) space",
            "Inbound inspection, GRN and putaway",
            "Location-wise binning and stock accuracy",
            "Pick, pack, labelling and kitting",
            "Cycle counts and periodic physical audits",
            "Order fulfilment and dispatch management",
            "Multi-city storage across our network"
        ],
        sections: [
            {
                heading: "Inventory accuracy as the baseline",
                paras: [
                    "Every inbound is checked against the purchase order and counted before it is accepted. Damages and short-receipts are recorded with photographs at the point of receipt, which is the only moment a claim can realistically be won.",
                    "Cycle counting runs continuously rather than once a year, so discrepancies surface in days instead of being discovered during an annual stock-take when nobody can reconstruct what happened."
                ]
            },
            {
                heading: "Value-added handling",
                paras: [
                    "Beyond storage, we handle the work that sits between receipt and dispatch: labelling and re-labelling, MRP stickering, kitting and bundling for promotions, quality segregation, and packing to your customer's specification.",
                    "For distribution businesses, this removes an entire layer of in-house manpower and the supervision that goes with it."
                ]
            }
        ],
        specs: [
            [
                "Space models",
                "Dedicated, shared or on-demand"
            ],
            [
                "Storage types",
                "Ambient, temperature-controlled and bonded (via network)"
            ],
            [
                "Handling",
                "GRN, putaway, pick-pack, kitting, labelling, dispatch"
            ],
            [
                "Stock control",
                "Location-wise binning with regular cycle counts"
            ],
            [
                "Reporting",
                "Stock, ageing and movement reports on an agreed cycle"
            ]
        ],
        faqs: [
            [
                "What is the minimum space we need to commit to?",
                "There is no fixed minimum. Shared space is billed on the pallet positions or square feet you actually occupy, which suits businesses whose volumes move with the season."
            ],
            [
                "Will we be able to see our stock position?",
                "Yes, you receive stock, ageing and movement reports on an agreed cycle, and we can align the format to whatever your ERP or accounts team already uses."
            ],
            [
                "Do you handle order fulfilment, or only storage?",
                "Both. We can run the full cycle from receipt through picking, packing and dispatch, including courier handover for direct-to-customer orders."
            ]
        ],
        industries: [
            "fmcg",
            "ecommerce-retail",
            "pharma-healthcare",
            "alcobev"
        ]
    },
    {
        slug: "transportation-distribution",
        title: "Transportation & Distribution",
        icon: "truck",
        teaser: "FTL, PTL and last-mile distribution with routing built around delivery windows.",
        heroSub: "Surface movement across India: full loads, part loads and multi-drop distribution, planned to hit the window rather than just the city.",
        intro: [
            "Transportation is the most visible part of logistics and the easiest to get wrong. Annantha operates full truckload, part truckload and multi-drop distribution with routing designed around when your customer needs the goods, not just where they are.",
            "Our fleet access combines contracted vehicles for committed lanes with a vetted partner network for coverage and peak capacity. That mix keeps rates competitive without leaving you without a vehicle on a Monday morning."
        ],
        capabilities: [
            "Full truckload (FTL) across all major lanes",
            "Part truckload (PTL) and shared loads",
            "Multi-drop city distribution",
            "Last-mile and appointment-based delivery",
            "Milk-run and scheduled route collection",
            "Open and closed body, container and trailer",
            "ODC and over-dimensional movement",
            "GPS-tracked vehicles with milestone updates"
        ],
        sections: [
            {
                heading: "Routing planned, not improvised",
                paras: [
                    "Multi-drop routes are sequenced before dispatch using delivery windows, unloading time and realistic road conditions, which is what separates a route that finishes by 4 PM from one that strands the last three drops to the next morning.",
                    "For regular distribution we build a fixed route plan with named vehicles and drivers, so your customers see the same crew and your dock knows what to expect."
                ]
            },
            {
                heading: "Capacity when the market is tight",
                paras: [
                    "Vehicle availability tightens predictably: festive season, quarter close, harvest movement. We plan committed capacity on your core lanes ahead of these peaks instead of bidding for trucks on the spot market when rates have already doubled.",
                    "Where a lane is genuinely constrained, we tell you early and offer the alternative, rather than confirming a vehicle that does not exist."
                ]
            }
        ],
        specs: [
            [
                "Load types",
                "FTL, PTL, part loads and multi-drop distribution"
            ],
            [
                "Vehicle options",
                "Open body, closed container, trailer, reefer, ODC"
            ],
            [
                "Coverage",
                "Pan-India trunk routes and intra-city distribution"
            ],
            [
                "Visibility",
                "GPS tracking with milestone and exception alerts"
            ],
            [
                "Proof of delivery",
                "Digital POD with consignee acknowledgement"
            ]
        ],
        faqs: [
            [
                "Do you provide dedicated vehicles for regular routes?",
                "Yes. For steady volumes we place dedicated vehicles on a monthly or annual contract, which gives you guaranteed capacity and a more predictable rate than booking per trip."
            ],
            [
                "Can you deliver into appointment-based retail docks?",
                "We handle appointment-based deliveries including modern trade and organised retail docks, where arrival slots and documentation requirements are strict."
            ],
            [
                "How do we get proof of delivery?",
                "Digital POD is captured at the consignee and shared with your team, with the physical copy returned alongside as required."
            ]
        ],
        industries: [
            "fmcg",
            "ecommerce-retail",
            "automotive-engineering",
            "agri-food"
        ]
    },
    {
        slug: "cold-chain",
        title: "Cold Chain Logistics",
        icon: "snowflake",
        teaser: "Temperature-controlled storage and transport with continuous monitoring and audit-ready records.",
        heroSub: "An unbroken temperature chain for pharmaceuticals, food and any product whose value depends on staying cold.",
        intro: [
            "In cold chain, the product either arrived within range or it did not, and if you cannot prove which, regulators and customers will assume the worst. Annantha runs temperature-controlled storage and movement with continuous monitoring, documented excursion handling and records you can hand to an auditor without caveats.",
            "We handle chilled, frozen and controlled-ambient ranges, and we plan for the failure cases: back-up power at the facility, pre-cooled vehicles, contingency routing and defined action when a reading drifts."
        ],
        capabilities: [
            "Frozen, chilled and controlled-ambient ranges",
            "Reefer vehicles with pre-cooling protocol",
            "Temperature-controlled warehousing",
            "Continuous data-logger monitoring",
            "Excursion alerts and documented response",
            "Insulated packaging and gel-pack solutions",
            "Cold-chain documentation for audit and recall",
            "Last-mile delivery within temperature range"
        ],
        sections: [
            {
                heading: "Monitoring that produces evidence",
                paras: [
                    "Data loggers record temperature through storage and transit, and the log travels with the consignment. On delivery you receive the full temperature history for that shipment, not a generic certificate.",
                    "Readings outside range trigger an alert to the control desk during the movement, while something can still be done, rather than appearing in a report a week later."
                ]
            },
            {
                heading: "Planning for the failure cases",
                paras: [
                    "Vehicles are pre-cooled before loading, because loading cold product into a warm container undoes the chain in the first twenty minutes. Facilities carry back-up power. Loading bays are managed to keep door-open time short.",
                    "Where a route genuinely carries risk (long transit, difficult terrain, unreliable power at destination) we design around it with insulated packaging and staged handover rather than hoping the reefer holds."
                ]
            }
        ],
        specs: [
            [
                "Temperature ranges",
                "Frozen, chilled and controlled-ambient bands"
            ],
            [
                "Transport",
                "Reefer vehicles with documented pre-cooling"
            ],
            [
                "Storage",
                "Temperature-controlled chambers with back-up power"
            ],
            [
                "Monitoring",
                "Continuous data-logger records per consignment"
            ],
            [
                "Compliance",
                "Audit-ready temperature documentation and excursion log"
            ]
        ],
        faqs: [
            [
                "What happens if the temperature goes out of range in transit?",
                "An alert reaches our control desk, we act on it during the movement, and the excursion is documented with its cause, duration and the action taken, so you can make a proper product decision rather than guessing."
            ],
            [
                "Do you provide the temperature records with each delivery?",
                "Yes. The data-logger history for that specific consignment is provided, which is what auditors and quality teams actually require."
            ],
            [
                "Can you handle small quantities that do not fill a reefer?",
                "Yes, through validated insulated packaging and gel-pack solutions for smaller consignments, and through shared reefer movements on regular lanes."
            ]
        ],
        industries: [
            "pharma-healthcare",
            "agri-food",
            "fmcg",
            "alcobev"
        ]
    },
    {
        slug: "specialised-cargo-handling",
        title: "Specialised Cargo Handling",
        icon: "crane",
        teaser: "Oversized, fragile, hazardous and high-value consignments that will not fit a standard load.",
        heroSub: "Cargo that needs a plan before it needs a vehicle: project loads, delicate equipment, regulated goods and anything a general carrier would rather not touch.",
        intro: [
            "Most freight is a pallet in a truck. Specialised cargo is everything else: a machine too wide for a standard body, an instrument that fails on vibration, a drum that carries a hazard class, a consignment whose value makes the route a security question. These do not fail at the driving. They fail at the survey nobody did, the permit nobody applied for and the crane that arrived an hour after the slot closed.",
            "Annantha plans these movements backwards from the unloading point. We survey the site, confirm access, dimensions and lifting arrangements, select the body type and securing method, obtain the permits, and only then schedule the vehicle. The quotation reflects that plan rather than a per-kilometre rate that collapses on the first obstacle."
        ],
        capabilities: [
            "Over-dimensional and project cargo movement",
            "Fragile and vibration-sensitive equipment",
            "Hazardous and regulated cargo (with correct classification)",
            "High-value consignments with escorted movement",
            "Site survey, route survey and access assessment",
            "Crane, forklift and hydraulic equipment coordination",
            "Custom crating, bracing and lashing",
            "Permits, escorts and statutory clearances"
        ],
        sections: [
            {
                heading: "The survey comes before the quotation",
                paras: [
                    "For anything outside standard dimensions we survey both ends before committing to a rate. Gate width, turning radius, floor loading, overhead clearance, lift capacity and the realistic working window at the destination all change the plan, and all of them are cheaper to discover on a survey than on delivery day.",
                    "The route is checked the same way: height restrictions, bridge limits, permitted hours and the state boundaries where an over-dimensional permit is required. Where a night movement or a police escort is mandated, it is arranged as part of the job rather than raised as a surprise."
                ]
            },
            {
                heading: "Packing and securing specified per consignment",
                paras: [
                    "Securing is specified for the cargo, not the vehicle. Vibration-sensitive instruments move on shock-absorbing mounts with tilt and impact indicators. Machined surfaces get VCI protection and custom crating. Hazardous goods are classified, labelled and segregated to the applicable rules, with the documentation prepared before loading.",
                    "Every movement is photographed at load and at delivery. For high-value cargo we add sealed handling, a named custodian and a signed handover at each transfer, which is the only record that holds up when a claim is argued months later."
                ]
            }
        ],
        specs: [
            [
                "Cargo types",
                "ODC, project, fragile, hazardous, high-value and equipment"
            ],
            [
                "Planning",
                "Site survey, route survey and written movement plan"
            ],
            [
                "Equipment",
                "Flatbed, low-bed, hydraulic axles, cranes and forklifts"
            ],
            [
                "Compliance",
                "ODC permits, escorts and hazard classification"
            ],
            [
                "Evidence",
                "Photographic record at load and delivery, sealed handover"
            ]
        ],
        faqs: [
            [
                "How far in advance do you need to plan an over-dimensional move?",
                "For a permit-bearing ODC movement, plan on one to three weeks depending on the states crossed. Fragile or high-value moves inside normal dimensions can usually be arranged within a few days of the site survey."
            ],
            [
                "Do you handle hazardous cargo?",
                "Yes, where the goods are correctly classified and the required licences are in place. We confirm classification, packaging group and documentation before accepting the consignment rather than at the check post."
            ],
            [
                "Who is responsible if the equipment is damaged in transit?",
                "The movement is insured, and the photographic record at load and delivery establishes condition at each point. That evidence is what makes a claim payable instead of disputed."
            ]
        ],
        industries: [
            "manufacturing-industrial",
            "oil-gas",
            "automotive-engineering",
            "bfsi"
        ]
    },
    {
        slug: "courier-express",
        title: "Courier & Express Services",
        icon: "package",
        teaser: "Domestic and international express for documents, samples and time-critical parcels.",
        heroSub: "Time-definite movement for the consignments that cannot wait for the next scheduled truck.",
        intro: [
            "Some shipments are small and still urgent: a tender document, a replacement part that has a line stopped, a sample a customer is waiting on. Annantha runs domestic and international express with a committed delivery window and a person you can call about it.",
            "Volume customers get account-based billing and a single monthly invoice instead of paying counter rates per consignment, which usually produces a visible saving within the first quarter."
        ],
        capabilities: [
            "Domestic express across India",
            "International express and courier",
            "Document and sample movement",
            "Time-definite and same-day options",
            "Bulk and e-commerce parcel handling",
            "Scheduled daily pickup from your premises",
            "Cash-on-delivery and prepaid handling",
            "Account billing with consolidated invoicing"
        ],
        sections: [
            {
                heading: "Time-definite, not best-effort",
                paras: [
                    "Every express booking carries a committed delivery window, and exceptions are communicated the moment they are known. The difference between a courier that tells you about a delay and one that does not is the difference between managing your customer and apologising to them.",
                    "Scheduled daily pickup means your dispatch team hands over at a fixed time rather than calling for a pickup and waiting."
                ]
            },
            {
                heading: "Built for regular, repeat volume",
                paras: [
                    "For businesses shipping daily (e-commerce sellers, distributors, service companies moving spares) we set up an account with agreed rates, consolidated billing and a reconciliation report.",
                    "Returns and undelivered consignments are handled as a defined flow rather than left to accumulate at a branch."
                ]
            }
        ],
        specs: [
            [
                "Coverage",
                "Domestic pan-India and international destinations"
            ],
            [
                "Consignment types",
                "Documents, samples, parcels and bulk e-commerce"
            ],
            [
                "Service levels",
                "Same-day, next-day and time-definite express"
            ],
            [
                "Pickup",
                "Scheduled daily pickup for account customers"
            ],
            [
                "Billing",
                "Account-based with consolidated monthly invoicing"
            ]
        ],
        faqs: [
            [
                "Do you offer cash-on-delivery?",
                "Yes, with remittance on an agreed cycle and a reconciliation statement so COD collections can be matched against orders."
            ],
            [
                "Can you arrange a fixed daily pickup?",
                "Yes. Account customers get a scheduled pickup window from their premises, which removes the daily call-and-wait."
            ],
            [
                "How are undelivered shipments handled?",
                "They follow a defined re-attempt and return flow with status visibility, rather than sitting at a branch until someone asks."
            ]
        ],
        industries: [
            "electronics-technology",
            "ecommerce-retail",
            "bfsi",
            "pharma-healthcare"
        ]
    },
    {
        slug: "reverse-logistics",
        title: "Reverse Logistics",
        icon: "refresh",
        teaser: "Returns, repairs, replacements, recalls and disposal managed as a controlled flow.",
        heroSub: "The journey back, run with the same discipline as the journey out, so returns stop being a cost you cannot see.",
        intro: [
            "Most businesses measure outbound logistics closely and treat returns as an afterthought. That is where the leakage sits: unrecovered goods, unresolved credit notes, stock that is technically returned but physically untraceable. Annantha runs reverse flows with the same documentation discipline as forward movement.",
            "Every returned unit is picked up against a reference, inspected, graded and routed back to sellable stock, to repair, to the supplier, or to compliant disposal, with the outcome recorded so your finance team can close the loop."
        ],
        capabilities: [
            "Customer and channel returns pickup",
            "Inspection, grading and disposition",
            "Repair and refurbishment routing",
            "Replacement and exchange delivery",
            "Product recall execution",
            "Supplier and vendor returns",
            "Scrap, e-waste and compliant disposal",
            "Return reconciliation and reporting"
        ],
        sections: [
            {
                heading: "Disposition decided on evidence",
                paras: [
                    "Returned goods are inspected and graded against criteria you define (resellable, repairable, scrap) with photographs attached to the record. That removes the dispute that otherwise follows every return claim.",
                    "Items that can go straight back into sellable stock do so quickly, which is where most of the recoverable value in a returns programme actually sits."
                ]
            },
            {
                heading: "Recalls executed under time pressure",
                paras: [
                    "A recall is a logistics problem with a regulatory deadline. We work from batch and lot references to locate affected stock across the chain, pull it back, and produce the reconciliation that proves what was recovered.",
                    "Because the same team already handles your forward flow, we know where the stock went, which is the hard part of any recall."
                ]
            }
        ],
        specs: [
            [
                "Flows handled",
                "Returns, repairs, replacements, recalls, disposal"
            ],
            [
                "Inspection",
                "Graded disposition with photographic record"
            ],
            [
                "Recovery",
                "Return-to-stock, repair routing or supplier return"
            ],
            [
                "Disposal",
                "Compliant scrap and e-waste handling"
            ],
            [
                "Reporting",
                "Return reconciliation against original despatch"
            ]
        ],
        faqs: [
            [
                "Can you handle returns for our e-commerce channel?",
                "Yes, including customer pickup, inspection, grading and return-to-stock, with a reconciliation report against the original order."
            ],
            [
                "Do you manage product recalls?",
                "We execute recalls from batch and lot references, recover affected stock and provide the documentation required to demonstrate what was recovered."
            ],
            [
                "What happens to goods that cannot be resold?",
                "They are routed to repair, returned to the supplier, or sent for compliant disposal, whichever your policy specifies, and the outcome is recorded."
            ]
        ],
        industries: [
            "ecommerce-retail",
            "electronics-technology",
            "fmcg",
            "automotive-engineering"
        ]
    },
    {
        slug: "procurement",
        title: "Procurement Solutions",
        icon: "cart",
        teaser: "Sourcing, negotiation and purchase execution that lands at your dock on time.",
        heroSub: "Buying handled as part of the supply chain, because a good price on material that arrives late is not a saving.",
        intro: [
            "Procurement and logistics are usually run by different teams with different incentives, which is how a company ends up paying air freight to rescue a purchase that was placed to hit a price target. Annantha runs both, so sourcing decisions carry their delivery consequences with them.",
            "We source, compare, negotiate and execute the purchase, then move the material through our own network, giving you one accountable party from supplier gate to your floor."
        ],
        capabilities: [
            "Supplier identification and evaluation",
            "Rate discovery and comparative analysis",
            "Commercial negotiation and finalisation",
            "Purchase order placement and follow-up",
            "Quality and quantity verification at source",
            "Consolidation of multi-supplier purchases",
            "Inbound movement to your site or our warehouse",
            "Spend reporting and savings tracking"
        ],
        sections: [
            {
                heading: "Sourcing with the landed cost in view",
                paras: [
                    "A comparison that stops at unit price is incomplete. We evaluate suppliers on landed cost: price, freight, packaging, taxes, lead time and the working capital tied up in the resulting stock. That quite often reverses the apparent ranking.",
                    "Supplier evaluation includes the practical checks: can they hold the lead time, do they have capacity at your peak, will they take a return."
                ]
            },
            {
                heading: "Follow-up as a discipline",
                paras: [
                    "Most purchase delays are not surprises; they are known a week in advance by someone who did not escalate. We follow up against the committed dispatch date and raise the exception early, with an alternative where one exists.",
                    "Material is verified for quality and quantity before it leaves the supplier where the value justifies it, which is far cheaper than discovering the problem after it has been freighted across the country."
                ]
            }
        ],
        specs: [
            [
                "Scope",
                "Sourcing, negotiation, PO execution and inbound movement"
            ],
            [
                "Evaluation",
                "Landed-cost comparison across shortlisted suppliers"
            ],
            [
                "Verification",
                "Quality and quantity checks at source where required"
            ],
            [
                "Consolidation",
                "Multi-supplier purchases combined into single movements"
            ],
            [
                "Reporting",
                "Spend, lead-time and savings tracking"
            ]
        ],
        faqs: [
            [
                "Do you buy on your account or ours?",
                "Either model works. We can act as your purchasing agent against your account, or buy and supply on our own account, whichever suits your finance structure."
            ],
            [
                "How do you demonstrate savings?",
                "Against a documented baseline: previous landed cost per unit versus current, with the comparison shared in the periodic spend report."
            ],
            [
                "Can you handle urgent, one-off purchases?",
                "Yes. Spot sourcing for urgent requirements is a routine part of the service, including expedited inbound movement."
            ]
        ],
        industries: [
            "manufacturing-industrial",
            "ecommerce-retail",
            "automotive-engineering",
            "fmcg"
        ]
    },
    {
        slug: "vendor-management",
        title: "Vendor Management",
        icon: "users",
        teaser: "Onboarding, performance tracking and compliance across your whole vendor base.",
        heroSub: "One team holding your transporters, suppliers and service partners to the same standard.",
        intro: [
            "Companies that have grown by adding vendors one at a time usually end up with twenty relationships, no comparable performance data and no idea which ones are actually costing them money. Annantha takes over vendor administration and runs it to a single standard.",
            "That means documented onboarding, verified compliance, measured performance and a periodic review that results in decisions (renegotiate, replace or consolidate) rather than a report nobody acts on."
        ],
        capabilities: [
            "Vendor identification and onboarding",
            "Documentation and compliance verification",
            "Rate negotiation and contract management",
            "SLA definition and performance scorecards",
            "Periodic performance review and rating",
            "Invoice verification and dispute resolution",
            "Vendor consolidation and rationalisation",
            "Escalation handling and corrective action"
        ],
        sections: [
            {
                heading: "Performance you can compare",
                paras: [
                    "Each vendor is scored on the same measures: on-time performance, damage and shortage rate, documentation accuracy, responsiveness and billing correctness. Comparable scores are what make a renegotiation conversation possible.",
                    "Scorecards are shared with the vendors themselves. Most performance problems improve once a supplier knows they are being measured on something specific."
                ]
            },
            {
                heading: "Compliance kept current",
                paras: [
                    "Registrations, licences, insurance cover and statutory documents are collected at onboarding and tracked to expiry, with renewals chased before they lapse. An expired permit discovered at a checkpoint is an avoidable, expensive surprise.",
                    "Invoice verification against agreed rates catches the slow drift of unexplained charges that otherwise passes through accounts payable unchallenged."
                ]
            }
        ],
        specs: [
            [
                "Scope",
                "Onboarding, contracting, performance, compliance, billing"
            ],
            [
                "Measurement",
                "Standard scorecard across all vendors"
            ],
            [
                "Compliance",
                "Document tracking with expiry and renewal follow-up"
            ],
            [
                "Commercials",
                "Rate negotiation and invoice verification"
            ],
            [
                "Review cycle",
                "Periodic performance review with corrective actions"
            ]
        ],
        faqs: [
            [
                "Do we have to change our existing vendors?",
                "No. We usually start by managing the vendors you already use, measure them, and only recommend changes where the data supports it."
            ],
            [
                "How are vendor disputes handled?",
                "Through a documented escalation path with agreed timelines, so disputes are resolved against evidence rather than relationship pressure."
            ],
            [
                "Can this cover non-logistics vendors?",
                "Yes, the same onboarding, compliance and performance framework applies to suppliers and service partners generally."
            ]
        ],
        industries: [
            "bfsi",
            "oil-gas",
            "fmcg",
            "automotive-engineering"
        ]
    },
    {
        slug: "lubricant-logistics",
        title: "Lubricant Logistics",
        icon: "droplet",
        teaser: "Specialised handling, storage and distribution of lubricants, oils and allied products.",
        heroSub: "Packed lubricants and oils moved by crews who understand leakage, stacking limits and dangerous-goods paperwork.",
        intro: [
            "Lubricants look like ordinary packaged freight until something leaks. Drums, pails and packs carry specific stacking, segregation and handling requirements, and a single damaged container can contaminate an entire load and the vehicle with it.",
            "Annantha handles lubricant movement as a specialised flow: correct vehicle selection, trained loading crews, spill-aware handling and the documentation that regulated products require."
        ],
        capabilities: [
            "Drum, pail, pack and bulk-pack movement",
            "OEM and distributor channel distribution",
            "Dedicated and shared vehicle options",
            "Stacking and segregation as per product norms",
            "Spill-aware handling and containment",
            "Dangerous-goods documentation where applicable",
            "Depot and distributor-point replenishment",
            "Storage with batch and lot traceability"
        ],
        sections: [
            {
                heading: "Handling that prevents the loss",
                paras: [
                    "Loading crews are trained on stacking limits, drum orientation and securing, the three things that cause most in-transit lubricant damage. Vehicles are inspected for contamination before loading, because residue from a previous load is a real risk with oils.",
                    "Where a consignment mixes grades or includes products with segregation requirements, the load plan reflects it rather than treating every carton the same."
                ]
            },
            {
                heading: "Distribution across the channel",
                paras: [
                    "We replenish depots, distributors and retail points on scheduled routes, with batch traceability maintained through storage and dispatch so a quality query can be traced to a specific lot.",
                    "For OEM and industrial customers, delivery is coordinated to plant schedules and unloading availability rather than arriving unannounced."
                ]
            }
        ],
        specs: [
            [
                "Pack types",
                "Drums, barrels, pails, packs and bulk packs"
            ],
            [
                "Vehicles",
                "Closed body and container, inspected before loading"
            ],
            [
                "Handling",
                "Trained crews with stacking and segregation protocol"
            ],
            [
                "Compliance",
                "Dangerous-goods documentation where applicable"
            ],
            [
                "Traceability",
                "Batch and lot tracking through storage and dispatch"
            ]
        ],
        faqs: [
            [
                "Do you handle hazardous-classified lubricants?",
                "We handle packed lubricants and allied products including those with dangerous-goods classification, with the required documentation and vehicle compliance in place."
            ],
            [
                "Can you manage distributor replenishment on a schedule?",
                "Yes. Scheduled route-based replenishment to depots and distributor points is a standard part of this service."
            ],
            [
                "Is batch traceability maintained?",
                "Yes, through both storage and dispatch, so any quality query can be traced back to a specific batch and lot."
            ]
        ],
        industries: [
            "oil-gas",
            "automotive-engineering",
            "fmcg"
        ]
    },
    {
        slug: "atm-movement",
        title: "ATM Movement & Cash Logistics",
        icon: "atm",
        teaser: "Secure ATM shifting, installation support and sensitive asset movement for BFSI.",
        heroSub: "High-value, high-sensitivity movement handled with the security protocol and documentation that banking operations require.",
        intro: [
            "Moving an ATM is not a furniture job. The machine is heavy, sensitive, expensive and part of a regulated banking estate, and the site it is going into usually has access constraints that only become apparent on arrival.",
            "Annantha handles ATM shifting, installation support and the associated secure movement for banks, white-label operators and their service partners, with site surveys, trained crews and a documented chain of custody at every handover."
        ],
        capabilities: [
            "ATM shifting between sites",
            "New site installation support",
            "Site survey and access assessment",
            "Specialised lifting and handling equipment",
            "Secure, escorted movement",
            "Chain-of-custody documentation",
            "Decommissioning and return movement",
            "Coordination with bank and vendor teams"
        ],
        sections: [
            {
                heading: "Surveyed before it is scheduled",
                paras: [
                    "Access, floor loading, lift dimensions, approach road and permitted working hours are assessed before a date is committed. Most failed ATM moves fail on a detail that a thirty-minute site visit would have caught.",
                    "The move plan is shared in advance with the bank's team and the site so everyone is working from the same sequence."
                ]
            },
            {
                heading: "Custody documented at every handover",
                paras: [
                    "Asset condition is recorded at pickup and again at delivery, with serial numbers and photographs. Each handover is signed. For a regulated asset, the documentation is as much the deliverable as the movement itself.",
                    "Movements are escorted where the value and route require it, with route and timing planned rather than left to the driver."
                ]
            }
        ],
        specs: [
            [
                "Scope",
                "Shifting, installation support, decommissioning and return"
            ],
            [
                "Pre-work",
                "Site survey covering access, loading and working hours"
            ],
            [
                "Equipment",
                "Specialised lifting and handling gear with trained crew"
            ],
            [
                "Security",
                "Escorted movement with planned route and timing"
            ],
            [
                "Documentation",
                "Serial-level chain of custody with condition record"
            ]
        ],
        faqs: [
            [
                "Do you carry out a site survey before the move?",
                "Yes, as standard. Access, floor loading, lift dimensions and permitted working hours are assessed before a move date is confirmed."
            ],
            [
                "How is the asset tracked during movement?",
                "Through serial-level chain-of-custody documentation with condition records and photographs captured at pickup and delivery, and a signature at each handover."
            ],
            [
                "Can you coordinate with our existing ATM service vendor?",
                "Yes. We routinely work alongside bank teams, white-label operators and their installation or maintenance vendors."
            ]
        ],
        industries: [
            "bfsi"
        ]
    }
];
const getService = (slug)=>services.find((s)=>s.slug === slug);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/content/site.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "extendedCapabilities",
    ()=>extendedCapabilities,
    "hero",
    ()=>hero,
    "process",
    ()=>process,
    "site",
    ()=>site,
    "stats",
    ()=>stats,
    "trust",
    ()=>trust,
    "why",
    ()=>why
]);
const site = {
    name: "Annantha",
    legalName: "Annantha Logistics",
    tagline: "Excellence in Every Delivery",
    domain: "www.annantha.com",
    baseUrl: "https://www.annantha.com",
    phone: "+91 7255 782 940",
    phoneHref: "+917255782940",
    phoneAlt: "+91 7885 772 940",
    whatsapp: "917255782940",
    email: "info@annantha.com",
    addressLine: "L-25 Radha Vihar, New Sanganer Road",
    addressCity: "Jaipur, Rajasthan 302019",
    locality: "Jaipur",
    region: "Rajasthan",
    postalCode: "302019",
    country: "IN",
    founder: "Vijay Kumar",
    founderRole: "Founder",
    hours: "24/7 operations · Office: Mon to Sat, 9:30 AM to 7:00 PM",
    /** Company profile PDF, served from /public. */ brochure: "/annantha-company-profile.pdf",
    linkedin: "https://www.linkedin.com/company/annantha",
    facebook: "https://www.facebook.com/annantha",
    instagram: "https://www.instagram.com/annantha"
};
const hero = {
    h1Top: "The future moves.",
    h1Accent: "We help move it.",
    kicker: "Moving goods. Connecting possibilities.",
    body: "Businesses are constantly evolving. Their supply chains should be ready to " + "move with them. Whether it is cargo transportation, warehousing or a more " + "complex logistics requirement, Annantha is here to help create a more " + "connected way forward.",
    /** Keeps the search-visible keywords in the panel under the headline. */ sub: "End-to-end logistics and supply chain solutions, from Jaipur across India."
};
const stats = [
    {
        num: 11,
        suffix: "+",
        label: "Logistics services under one roof"
    },
    {
        num: 10,
        suffix: "+",
        label: "Industries served across India"
    },
    {
        num: 24,
        suffix: "/7",
        label: "Control tower & support"
    },
    {
        num: 99,
        suffix: "%",
        label: "On-time delivery commitment"
    }
];
const why = [
    [
        "End-to-End Supply Chain Management",
        "Procurement, storage, movement and returns handled by one accountable partner. No gaps between vendors, no finger-pointing."
    ],
    [
        "Customised Logistics Solutions",
        "Networks, routes and SLAs designed around your product, your seasonality and your customers, not forced into a standard template."
    ],
    [
        "Reliable & Secure Cargo Handling",
        "Trained crews, correct packaging, sealed movement and full insurance cover for sensitive, high-value and regulated cargo."
    ],
    [
        "Efficient Transportation & Distribution",
        "Optimised routing, multi-modal choices and consolidation that cut both transit time and freight spend."
    ],
    [
        "Streamlined Operations",
        "One point of contact, one reporting format and one invoice across every service you use."
    ],
    [
        "Commitment to Timely Deliveries",
        "Proactive milestone tracking and exception alerts, so a delay is flagged before it becomes your problem."
    ]
];
const process = [
    [
        "Understand",
        "We map your current flow (volumes, lanes, pain points and cost per shipment) before proposing anything."
    ],
    [
        "Design",
        "A written solution: mode mix, network, handling plan, SLAs and a transparent rate card."
    ],
    [
        "Execute",
        "Dedicated coordinators mobilise vehicles, space and manpower, with a documented handover."
    ],
    [
        "Improve",
        "Monthly performance reviews against agreed KPIs, with cost and service actions for the next quarter."
    ]
];
const trust = [
    "GST-registered & fully compliant",
    "Insured cargo movement",
    "Trained & verified handling crews",
    "Pan-India partner network",
    "Documented SOPs per account",
    "Transparent, single-invoice billing"
];
const extendedCapabilities = [
    {
        icon: "cart",
        title: "Procurement Support",
        text: "Sourcing, vendor negotiation and purchase coordination, so material arrives on the schedule your production or sales plan assumes.",
        href: "/services/procurement"
    },
    {
        icon: "users",
        title: "Vendor Management",
        text: "Onboarding, compliance tracking and performance measurement across your logistics vendors, with one scorecard instead of eight relationships.",
        href: "/services/vendor-management"
    },
    {
        icon: "layers",
        title: "Inventory Management",
        text: "Stock accuracy, ageing visibility, reorder triggers and FEFO or FIFO discipline, so you hold what sells and stop funding what does not."
    },
    {
        icon: "route",
        title: "Distribution Management",
        text: "Network design, stocking-point placement and replenishment planning across regions, built around delivery windows rather than vehicle availability."
    },
    {
        icon: "headset",
        title: "Shipment Coordination",
        text: "A named coordinator running bookings, handovers, documentation and exception calls across every leg, so chasing stops being your team's job."
    },
    {
        icon: "atm",
        title: "Equipment & ATM Movement",
        text: "Site-surveyed movement, installation support and escorted handling for ATMs, machinery and other equipment that will not fit in a standard load.",
        href: "/services/atm-movement"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/node_modules/next/navigation.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
})]);

//# sourceMappingURL=_16t7ul48997uk._.js.map