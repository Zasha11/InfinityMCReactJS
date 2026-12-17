import { StockControlContent } from "../services/stock-control/stock-control-content";
export default function StockControlPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_:is(a,summary):focus-visible]:rounded-[3px] [&_:is(a,summary):focus-visible]:outline-3 [&_:is(a,summary):focus-visible]:outline-gold-dark [&_:is(a,summary):focus-visible]:outline-offset-4"
    >
      <StockControlContent />
    </main>
  );
}
