import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_3, Fig1_2_4 } from '../figures/Figures';

export default function OrbitClassification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">軌道は、時間が経つと止まるか、周期的に戻るか、どちらでもないか、のいずれかです。本節では、この分類を離散時間と連続時間の両方で整理し、最も単純な軌道である固定点と周期点の安定性を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散力学系の固定点と周期点</h2>
            <p className="leading-relaxed">写像 <InlineMath math="f : X\to X" /> の反復では、同じ点に戻る軌道を、戻るまでの時間で分類します。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (固定点・周期点)">
                <p><InlineMath math="f(p) = p" /> を満たす点 <InlineMath math="p" /> を<b>固定点（fixed point）</b>という。<InlineMath math="f^n(p) = p" /> を満たす最小の正整数 <InlineMath math="n" /> が存在するとき、<InlineMath math="p" /> を<b>周期 <InlineMath math="n" /> の周期点（periodic point）</b>、<InlineMath math="n" /> を<b>最小周期</b>といい、集合 <InlineMath math="\{p, f(p), \ldots, f^{n-1}(p)\}" /> を<b>周期軌道</b>という。<InlineMath math="f^m(x)" /> が周期点になる <InlineMath math="m\ge0" /> があり <InlineMath math="x" /> 自身が周期点でないとき、<InlineMath math="x" /> を<b>最終周期点（eventually periodic point）</b>という。周期 <InlineMath math="n" /> の周期点全体を <InlineMath math="\mathrm{Per}_n(f)" />、固定点全体を <InlineMath math="\mathrm{Fix}(f)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (倍写像の周期点)">
                <p><InlineMath math="f(x) = 2x \bmod 1" /> について <InlineMath math="f^n(x) = 2^nx \bmod 1" /> であるから、<InlineMath math="f^n(x) = x" /> は <InlineMath math="(2^n-1)x\in\mathbb{Z}" /> と同値である。よって <InlineMath math="f^n" /> の固定点は <InlineMath math="x = k/(2^n-1)" />（<InlineMath math="k = 0,1,\ldots,2^n-2" />）の <InlineMath math="2^n-1" /> 個である。<InlineMath math="n=2" /> では <InlineMath math="0,\ 1/3,\ 2/3" /> であり、<InlineMath math="0" /> は固定点、<InlineMath math="1/3,\ 2/3" /> が最小周期 <InlineMath math="2" /> の点である。</p>
                <p>また <InlineMath math="x = 1/6" /> では <InlineMath math="f(1/6) = 1/3" /> となり、<InlineMath math="1/3" /> は周期点なので、<InlineMath math="1/6" /> は最終周期点である。</p>
            </ContentBox>
            <p className="leading-relaxed">周期点が稠密に存在するかどうかは、後の章でカオスを定義するときの要点になります。ここでは、周期点の個数の評価を1つ示します。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (倍写像の周期点の稠密性)">
                <p>倍写像 <InlineMath math="f(x) = 2x \bmod 1" /> について、周期点全体の集合は <InlineMath math="S^1 = \mathbb{R}/\mathbb{Z}" /> で稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 1.2-1 より、<InlineMath math="f^n" /> の固定点は <InlineMath math="k/(2^n-1)" /> である。区間 <InlineMath math="(a,b)\subset S^1" /> が与えられたとき、<InlineMath math="2^n-1 > 1/(b-a)" /> となる <InlineMath math="n" /> をとる。隣り合う固定点の間隔 <InlineMath math="1/(2^n-1)" /> は <InlineMath math="b-a" /> より小さいので、<InlineMath math="(a,b)" /> は <InlineMath math="f^n" /> の固定点（すなわち周期点）を含む。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続力学系の平衡点と周期軌道</h2>
            <p className="leading-relaxed">流れでは、時間が連続なので、周期は実数になります。軌道の形で分類するために、まず、同じ点に戻る時間の集合を調べます。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (平衡点・周期軌道)">
                <p>流れ <InlineMath math="\varphi" /> で、すべての <InlineMath math="t" /> に対して <InlineMath math="\varphi^t(p) = p" /> となる点 <InlineMath math="p" /> を<b>平衡点（equilibrium）</b>という。ある <InlineMath math="T>0" /> に対して <InlineMath math="\varphi^T(x) = x" /> であり、<InlineMath math="x" /> が平衡点でないとき、<InlineMath math="x" /> を<b>周期点</b>、このような <InlineMath math="T" /> の最小値を<b>最小周期</b>、軌道 <InlineMath math="O(x)" /> を<b>周期軌道（periodic orbit）</b>、または<b>閉軌道</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (調和振動子)">
                <p><InlineMath math="\dot x = y,\ \dot y = -x" /> の流れは、回転 <InlineMath math="\varphi^t(x_0,y_0) = (x_0\cos t + y_0\sin t,\ -x_0\sin t + y_0\cos t)" /> である。原点は平衡点で、それ以外の点は最小周期 <InlineMath math="2\pi" /> の周期点であり、周期軌道は原点を中心とする円周である。</p>
            </ContentBox>
            <p className="leading-relaxed">流れの軌道の形は、実は次の3種類しかありません。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (軌道の三分類)">
                <p><InlineMath math="T = \mathbb{R}" /> の流れ <InlineMath math="\varphi" /> が、距離空間 <InlineMath math="X" /> 上にあるとする。任意の <InlineMath math="x\in X" /> について、次のいずれか1つだけが成り立つ。</p>
                <p>(1) <InlineMath math="x" /> は平衡点である。</p>
                <p>(2) <InlineMath math="x" /> は周期点である。</p>
                <p>(3) 写像 <InlineMath math="t\mapsto\varphi^t(x)" /> は単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G = \{t\in\mathbb{R} : \varphi^t(x) = x\}" /> とおく。<InlineMath math="\varphi^{s+t}(x) = \varphi^s(\varphi^t(x))" /> より <InlineMath math="G" /> は <InlineMath math="\mathbb{R}" /> の部分群で、<InlineMath math="t\mapsto\varphi^t(x)" /> の連続性から閉集合である。<InlineMath math="\mathbb{R}" /> の閉部分群は <InlineMath math="\{0\}" />、<InlineMath math="\mathbb{R}" />、<InlineMath math="c\mathbb{Z}" />（<InlineMath math="c>0" />）のいずれかである。これらの3つの場合が、それぞれ (3)、(1)、(2) に対応する。(3) は <InlineMath math="G = \{0\}" /> のとき、<InlineMath math="\varphi^s(x) = \varphi^t(x)" /> が <InlineMath math="\varphi^{s-t}(x) = x" /> を導くことから単射となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">単射な軌道は、自分自身と交わらない曲線で、非周期的です。ただし、閉集合の中に収まっていても、周期的とは限りません。たとえば円周上の無理数回転の流れ（トーラス上の線形流れ）の軌道が、その例です。</p>

            <ContentBox type="example" title="Example 1.2-3 (トーラス上の線形流れ)">
                <p>トーラス <InlineMath math="T^2 = \mathbb{R}^2/\mathbb{Z}^2" /> 上の流れ <InlineMath math="\varphi^t(x,y) = (x+t,\ y+\omega t)" /> を考える。<InlineMath math="\varphi^T(x,y) = (x,y)" /> は、<InlineMath math="T\in\mathbb{Z}" /> かつ <InlineMath math="\omega T\in\mathbb{Z}" /> と同値である。<InlineMath math="\omega = 2" /> のとき <InlineMath math="T = 1" /> が最小周期で、すべての点が周期点である。<InlineMath math="\omega" /> が無理数のとき、そのような <InlineMath math="T\ne0" /> は存在しないので、すべての点で (3) が成り立ち、軌道は周期的でない。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>トーラス上の線形流れ。</>}>
                <Fig1_2_3 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固定点の安定性</h2>
            <p className="leading-relaxed">固定点の近くの軌道が、固定点に集まるか離れるかで、固定点の性質を区別します。</p>

            <ContentBox type="definition" title="Definition 1.2-3 (吸引的・反発的な固定点)">
                <p>距離空間 <InlineMath math="X" /> 上の連続写像 <InlineMath math="f" /> の固定点 <InlineMath math="p" /> が<b>吸引的（attracting）</b>であるとは、<InlineMath math="p" /> の近傍 <InlineMath math="U" /> があって、任意の <InlineMath math="x\in U" /> に対して <InlineMath math="f^n(x)\to p" />（<InlineMath math="n\to\infty" />）となることをいう。このとき <InlineMath math="W^s(p) = \{x : f^n(x)\to p\}" /> を <InlineMath math="p" /> の<b>吸引域（basin of attraction）</b>という。1次元で <InlineMath math="p" /> の近傍 <InlineMath math="U" /> があって、<InlineMath math="p" /> 以外の <InlineMath math="x\in U" /> が、ある <InlineMath math="n" /> について <InlineMath math="f^n(x)\notin U" /> となるとき、<InlineMath math="p" /> は<b>反発的（repelling）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (ロジスティック写像の固定点)">
                <p><InlineMath math="f(x) = rx(1-x)" /> は、固定点 <InlineMath math="p = 0" /> と <InlineMath math="p = 1-1/r" /> をもつ。<InlineMath math="r = 2" /> では <InlineMath math="p = 1/2" /> で、<InlineMath math="f'(p) = r(1-2p) = 0" /> である。<InlineMath math="x_0 = 0.3" /> から <InlineMath math="f(x_0) = 0.42,\ f^2(x_0) = 0.4872,\ f^3(x_0) \approx 0.4997" /> と、<InlineMath math="1/2" /> に急速に近づく。<InlineMath math="p=0" /> では <InlineMath math="f'(0) = 2 > 1" /> で、<InlineMath math="0" /> の近くの点は離れていく。</p>
            </ContentBox>

            <Figure label="Figure 1.2-2" caption={<>ロジスティック写像（<InlineMath math="r=2" />）の固定点への収束。</>}>
                <Fig1_2_4 />
            </Figure>

            <p className="leading-relaxed">1次元では、微分係数の絶対値で、吸引的か反発的かが判定できます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-3 (微分係数による判定)">
                <p><InlineMath math="f : I\to\mathbb{R}" /> が区間 <InlineMath math="I" /> 上の <InlineMath math="C^1" /> 級の写像で、<InlineMath math="p" /> が固定点であるとする。</p>
                <p>(1) <InlineMath math="|f'(p)|<1" /> ならば <InlineMath math="p" /> は吸引的である。</p>
                <p>(2) <InlineMath math="|f'(p)|>1" /> ならば <InlineMath math="p" /> は反発的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="|f'(p)|<\lambda<1" /> となる <InlineMath math="\lambda" /> をとる。<InlineMath math="f'" /> の連続性から、<InlineMath math="p" /> を含む閉区間 <InlineMath math="U = [p-\delta,p+\delta]" /> 上で <InlineMath math="|f'|\le\lambda" /> である。平均値の定理より、<InlineMath math="x\in U" /> に対して <InlineMath math="|f(x)-p| = |f(x)-f(p)| \le \lambda|x-p|" /> となる。よって <InlineMath math="f(U)\subset U" /> で、<InlineMath math="|f^n(x)-p|\le\lambda^n|x-p|\to0" /> である。</p>
                <p>(2) 同様に、<InlineMath math="|f'|\ge\mu>1" /> となる近傍 <InlineMath math="U" /> をとると、<InlineMath math="x\in U\setminus\{p\}" /> に対して <InlineMath math="f^k(x)\in U" /> である限り <InlineMath math="|f^k(x)-p|\ge\mu^k|x-p|" /> となるので、有限回で <InlineMath math="U" /> を出る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次の備考で、微分係数が絶対値 <InlineMath math="1" /> のときの扱いに触れます。</p>

            <ContentBox type="remark" title="中立的な固定点とその周辺">
                <p><InlineMath math="|f'(p)| = 1" /> のとき、固定点 <InlineMath math="p" /> は線形近似だけでは判定できません。たとえば <InlineMath math="f(x) = x - x^3" /> は <InlineMath math="p=0" /> で <InlineMath math="f'(0) = 1" /> ですが、<InlineMath math="0" /> の近くの点は、ゆっくり <InlineMath math="0" /> に近づきます（<InlineMath math="g(x)=x+x^3" /> では逆に離れます）。この形の固定点は、パラメータを動かしたときの分岐の現れる場所で、第5章で詳しく調べます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>離散系の軌道は固定点、周期点、最終周期点などに分類される。倍写像の周期点は稠密である（Definition 1.2-1、Proposition 1.2-1）。</li>
                    <li>流れの軌道は、平衡点、周期軌道、単射な軌道のいずれかである（Proposition 1.2-2）。</li>
                    <li>1次元の固定点は、微分係数の絶対値が1より小さければ吸引的、大きければ反発的である（Proposition 1.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
