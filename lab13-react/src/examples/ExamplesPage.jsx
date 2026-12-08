import CallbackDemo from './CallbackDemo';
import ContextDemo from './ContextDemo';
import CustomHooksDemo from './CustomHooksDemo';
import EffectDemo from './EffectDemo';
import FetchHookDemo from './FetchHookDemo';
import LayoutEffectDemo from './LayoutEffectDemo';
import MemoDemo from './MemoDemo';
import ReducerDemo from './ReducerDemo';
import RefDemo from './RefDemo';

// Shows every example on one page. To use it, render <ExamplesPage /> from main.jsx or App.jsx.
function ExamplesPage() {
  return (
    <>
      <EffectDemo />
      <RefDemo />
      <MemoDemo />
      <CallbackDemo />
      <ReducerDemo />
      <ContextDemo />
      <LayoutEffectDemo />
      <CustomHooksDemo />
      <FetchHookDemo />
    </>
  );
}

export default ExamplesPage;
