import { Route } from "react-router-dom";

export default function tabRoutesIterator(tab: any, idx: number) { 
    return <Route index={idx === 0} key={idx} path={tab.href} element={<tab.Component />} />;
}
