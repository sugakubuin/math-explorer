import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_2 } from '../figures/Figures';

export default function LinearSystemsReorganized() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">非線形系の平衡点の近くの挙動は、線形化した系で調べるのが出発点です。微分方程式では、2次元の線形系の相平面が、固有値によって分類されました。本節では、この分類を任意の次元に拡張し、固有値の実部の符号で、空間を安定・不安定・中心の3つの部分空間に分けます。そして、固有値が虚軸上にない双曲型の線形系が、安定部分空間の次元だけで位相的に分類されることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">安定・不安定・中心部分空間</h2>
            <p className="leading-relaxed"><InlineMath math="A" /> を <InlineMath math="n" /> 次実正方行列とし、流れ <InlineMath math="\varphi^t = e^{tA}" /> を考えます。固有値の実部が負、正、ゼロのどれであるかで、一般化固有空間を3つのグループに分けます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (安定・不安定・中心部分空間)">
                <p><InlineMath math="A" /> の固有値 <InlineMath math="\lambda" /> の実部の符号によって、<InlineMath math="\mathbb{R}^n" /> の部分空間を次のように定める。ここで <InlineMath math="V_\lambda" /> は、<InlineMath math="\lambda" /> と共役な固有値 <InlineMath math="\bar\lambda" /> の一般化固有空間を合わせた実部分空間とする。</p>
                <BlockMath math="\begin{aligned} E^s &= \bigoplus_{\mathrm{Re}\,\lambda<0}V_\lambda, \\ E^c &= \bigoplus_{\mathrm{Re}\,\lambda=0}V_\lambda, \\ E^u &= \bigoplus_{\mathrm{Re}\,\lambda>0}V_\lambda \end{aligned}" />
                <p>これらを、それぞれ<b>安定部分空間（stable subspace）</b>、<b>中心部分空間（center subspace）</b>、<b>不安定部分空間（unstable subspace）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (3次元の例)">
                <p><InlineMath math="A = \begin{pmatrix}-1&0&0\\0&0&-2\\0&2&1\end{pmatrix}" /> の固有値は、<InlineMath math="-1" /> と、<InlineMath math="\lambda^2-\lambda+4 = 0" /> の根 <InlineMath math="\lambda = (1\pm i\sqrt{15})/2" /> である。実部は、それぞれ <InlineMath math="-1" /> と <InlineMath math="1/2" /> で、<InlineMath math="E^s = \mathrm{span}\{e_1\}" />、<InlineMath math="E^u = \mathrm{span}\{e_2,e_3\}" />、<InlineMath math="E^c = \{0\}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">3つの部分空間は、<InlineMath math="A" /> で不変で、安定部分空間の点は指数的に <InlineMath math="0" /> に近づきます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (部分空間の分解と指数評価)">
                <p>(1) <InlineMath math="\mathbb{R}^n = E^s\oplus E^c\oplus E^u" /> で、各部分空間は <InlineMath math="e^{tA}" /> で不変である。</p>
                <p>(2) 正の定数 <InlineMath math="C,a" /> があって、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} |e^{tA}v|&\le Ce^{-at}|v| \quad (v\in E^s,\ t\ge0), \\ |e^{-tA}v|&\le Ce^{-at}|v| \quad (v\in E^u,\ t\ge0) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 線形代数学のジョルダン標準形（2-1 線形代数学II の Theorem 7.2-1）により、<InlineMath math="\mathbb{C}^n" /> は、固有値ごとの一般化固有空間の直和に分解され、それぞれが <InlineMath math="A" />、したがって <InlineMath math="e^{tA}" /> で不変である。複素共役な固有値の組を合わせれば、実部分空間への分解が得られる。</p>
                <p>(2) ジョルダン細胞の指数関数（3-5 微分方程式II の Theorem 2.2-1）より、固有値 <InlineMath math="\lambda" /> の一般化固有空間上で、<InlineMath math="e^{tA}" /> の成分は、<InlineMath math="e^{\mathrm{Re}\lambda\,t}" /> に <InlineMath math="t" /> の多項式と三角関数をかけた形の和である。<InlineMath math="E^s" /> のすべての固有値の実部は <InlineMath math="\le-2a<0" /> をみたすので、<InlineMath math="e^{-2at}p(t)\le Ce^{-at}" /> となる <InlineMath math="C" /> がとれる。<InlineMath math="E^u" /> についても、<InlineMath math="t" /> を <InlineMath math="-t" /> に替えて同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲型線形系の位相的分類</h2>
            <p className="leading-relaxed">中心部分空間がない場合、軌道の位相的な様子は、不安定性の「次元」だけで決まります。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (双曲型の行列)">
                <p>実正方行列 <InlineMath math="A" /> のすべての固有値の実部がゼロでないとき、すなわち <InlineMath math="E^c = \{0\}" /> のとき、<InlineMath math="A" /> は<b>双曲型（hyperbolic）</b>であるといい、原点を<b>双曲型平衡点</b>という。このとき <InlineMath math="\mathbb{R}^n = E^s\oplus E^u" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (2次元の分類)">
                <p>2次元で、固有値が <InlineMath math="\lambda_1,\lambda_2" /> の双曲型の行列は、次の3つに分かれる。両方の実部が負なら <InlineMath math="E^s = \mathbb{R}^2" />（沈点（ちんてん）・安定結節点または安定渦状点）、両方が正なら <InlineMath math="E^u = \mathbb{R}^2" />（湧点、ゆうてん）、実部が異符号なら <InlineMath math="\dim E^s = \dim E^u = 1" />（鞍点）である。たとえば <InlineMath math="A = \mathrm{diag}(-1,1)" /> は鞍点で、<InlineMath math="E^s = \mathrm{span}\{e_1\}" />、<InlineMath math="E^u = \mathrm{span}\{e_2\}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>2 次元の双曲型線形系の相図。</>}>
                <Fig3_1_2 />
            </Figure>

            <p className="leading-relaxed">固有値が複素数や重複する場合でも、安定な系は、すべて同じ型の流れに共役であることを示すために、軌道に沿って単調に減少するノルムを作ります。</p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (適合ノルム)">
                <p><InlineMath math="A" /> のすべての固有値の実部が負であるとき、<InlineMath math="\mathbb{R}^n" /> の内積 <InlineMath math="\langle\cdot,\cdot\rangle_A" /> で、そのノルム <InlineMath math="\|x\|_A" /> が次を満たすものが存在する。</p>
                <BlockMath math="\frac{d}{dt}\|e^{tA}x\|_A^2 = -|e^{tA}x|^2 < 0 \quad (x\ne0)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.1-1 (2) より <InlineMath math="|e^{tA}x|\le Ce^{-at}|x|" /> なので、次の積分は収束する。</p>
                <BlockMath math="\langle x,y\rangle_A = \int_0^\infty\langle e^{tA}x,e^{tA}y\rangle\,dt" />
                <p>これは対称な双線形形式で、<InlineMath math="\displaystyle \langle x,x\rangle_A\ge\int_0^{1}|e^{tA}x|^2dt>0" />（<InlineMath math="x\ne0" />、<InlineMath math="e^{tA}" /> は可逆なので <InlineMath math="e^{tA}x\ne0" />）より正定値である。半群の性質から <InlineMath math="\displaystyle \|e^{sA}x\|_A^2 = \int_s^\infty|e^{tA}x|^2dt" /> であり、<InlineMath math="s" /> で微分して主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題から、安定な線形系はすべて、<InlineMath math="\dot x = -x" /> と位相共役であることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (双曲型線形流れの位相共役)">
                <p>双曲型の行列 <InlineMath math="A,B\in M_n(\mathbb{R})" /> について、<InlineMath math="\dim E^s(A) = \dim E^s(B)" /> ならば、流れ <InlineMath math="e^{tA}" /> と <InlineMath math="e^{tB}" /> は位相共役である。すなわち、同相写像 <InlineMath math="h : \mathbb{R}^n\to\mathbb{R}^n" /> で <InlineMath math="h(e^{tA}x) = e^{tB}h(x)" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="E^s(A)" /> に固有値の実部がすべて負の行列 <InlineMath math="A_s = A|_{E^s}" /> を考える。Lemma 3.1-1 のノルムについて、各 <InlineMath math="x\ne0" /> に対し、<InlineMath math="t\mapsto\|e^{tA_s}x\|_A" /> は連続で狭義単調減少し、<InlineMath math="t\to\infty" /> で <InlineMath math="0" />、<InlineMath math="t\to-\infty" /> で <InlineMath math="\infty" /> に向かうので、<InlineMath math="\|e^{\tau(x)A_s}x\|_A = 1" /> となる <InlineMath math="\tau(x)" /> がただ1つ定まり、<InlineMath math="x\mapsto\tau(x)" /> は連続である。次を定める。</p>
                <BlockMath math="h_s(x) = e^{\tau(x)}\,e^{\tau(x)A_s}x\quad(x\ne0), \qquad h_s(0) = 0" />
                <p><InlineMath math="\tau(e^{sA_s}x) = \tau(x)-s" /> より、<InlineMath math="h_s(e^{sA_s}x) = e^{-s}h_s(x)" /> となり、<InlineMath math="h_s" /> は <InlineMath math="\dot x = Ax" /> の流れを <InlineMath math="\dot x = -x" /> の流れに写す。逆写像も同様の式で与えられ、<InlineMath math="h_s" /> は同相写像である。<InlineMath math="E^u(A)" /> 上では時間を反転して <InlineMath math="h_u" /> を得る。</p>
                <p><InlineMath math="E^s(A)\cong\mathbb{R}^k" />、<InlineMath math="E^u(A)\cong\mathbb{R}^{n-k}" /> の座標で、<InlineMath math="h = (h_s,h_u)" /> は、<InlineMath math="e^{tA}" /> を <InlineMath math="(-\mathrm{Id}_k,\mathrm{Id}_{n-k})" /> の指数流れに共役にする。<InlineMath math="B" /> についても同じで、<InlineMath math="k = \dim E^s(A) = \dim E^s(B)" /> なら、2つの共役の合成で <InlineMath math="e^{tA}" /> と <InlineMath math="e^{tB}" /> が共役になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例で、共役が何を保っているかを見ます。</p>

            <ContentBox type="example" title="Example 3.1-3 (鞍点と共役)">
                <p><InlineMath math="A = \mathrm{diag}(-1,1)" /> と <InlineMath math="B = \begin{pmatrix}-2&1\\0&3\end{pmatrix}" /> は、どちらも鞍点で <InlineMath math="\dim E^s = 1" /> であるから、Theorem 3.1-1 により位相共役である。一方 <InlineMath math="C = \mathrm{diag}(-1,-1)" /> は <InlineMath math="\dim E^s = 2" /> なので、<InlineMath math="A" /> とは共役でない。実際、同相写像 <InlineMath math="h" /> が共役を与えるとすると、<InlineMath math="h" /> は <InlineMath math="t\to\infty" /> で <InlineMath math="0" /> に収束する点の集合を互いに写す。<InlineMath math="C" /> の流れではすべての点が <InlineMath math="0" /> に収束するが、<InlineMath math="A" /> の流れでは <InlineMath math="E^s" /> 上の点だけが <InlineMath math="0" /> に収束するので、これは全単射性に反する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散時間の線形写像</h2>
            <p className="leading-relaxed">連続時間では虚軸が分かれ目でしたが、離散時間の線形写像 <InlineMath math="x\mapsto Lx" /> では、単位円周が分かれ目になります。</p>

            <ContentBox type="definition" title="Definition 3.1-3 (双曲型の線形写像)">
                <p>実正方行列 <InlineMath math="L" /> の固有値の絶対値がどれも <InlineMath math="1" /> でないとき、<InlineMath math="L" /> は<b>双曲型</b>であるという。<InlineMath math="|\lambda|<1" /> の固有値に対応する一般化固有空間の和を <InlineMath math="E^s" />、<InlineMath math="|\lambda|>1" /> のものの和を <InlineMath math="E^u" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-4 (固有値の絶対値による分類)">
                <p><InlineMath math="L = \begin{pmatrix}1/2&0\\0&2\end{pmatrix}" /> は双曲型で、<InlineMath math="E^s = \mathrm{span}\{e_1\}" />、<InlineMath math="E^u = \mathrm{span}\{e_2\}" /> である。<InlineMath math="L^n(x,y) = (x/2^n,\ 2^ny)" /> は、<InlineMath math="x" /> 方向に縮み <InlineMath math="y" /> 方向に伸び、軌道は双曲線 <InlineMath math="xy = \mathrm{const}" /> の上を動く。一方 <InlineMath math="\begin{pmatrix}1&0\\0&2\end{pmatrix}" /> は固有値 <InlineMath math="1" /> をもち、双曲型でない。</p>
            </ContentBox>
            <p className="leading-relaxed">連続時間との関係は、指数写像で与えられます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (時間1写像と双曲性)">
                <p>行列 <InlineMath math="A" /> の流れの時間 <InlineMath math="1" /> 写像 <InlineMath math="e^A" /> が双曲型であることと、<InlineMath math="A" /> が双曲型であることは同値である。このとき <InlineMath math="E^s(e^A) = E^s(A)" />、<InlineMath math="E^u(e^A) = E^u(A)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> の固有値を <InlineMath math="\lambda" /> とすると、<InlineMath math="e^A" /> の固有値は <InlineMath math="e^\lambda" /> で、一般化固有空間も同じである（ジョルダン標準形による）。<InlineMath math="|e^\lambda| = e^{\mathrm{Re}\lambda}" /> であるから、<InlineMath math="|e^\lambda|<1" />、<InlineMath math="=1" />、<InlineMath math=">1" /> は、それぞれ <InlineMath math="\mathrm{Re}\lambda<0" />、<InlineMath math="=0" />、<InlineMath math=">0" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、これまでの議論の位置づけを整理します。</p>

            <ContentBox type="remark" title="線形系の分類から非線形系へ">
                <p>線形系では、双曲型であれば、安定・不安定部分空間の次元だけで流れが位相的に決まりました（逆に、共役ならば <InlineMath math="\dim E^s" /> が等しいことも、ユークリッド空間の次元の位相不変性から従います）。この事実は、非線形系でも平衡点の近くで成り立つと期待されます。それを保証するのが、次の §3.2 以降で述べる安定多様体定理とハートマン＝グロブマンの定理です。一方、中心部分空間が非自明な場合は、線形化だけでは非線形の振る舞いが決まりません。これが第4章の中心多様体理論の動機になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>固有値の実部の符号により、<InlineMath math="\mathbb{R}^n = E^s\oplus E^c\oplus E^u" /> と分解され、安定・不安定の部分空間上で指数評価が成り立つ（Definition 3.1-1、Proposition 3.1-1）。</li>
                    <li>双曲型の線形流れは、<InlineMath math="\dim E^s" /> だけで位相共役類が決まる（Theorem 3.1-1）。</li>
                    <li>離散時間では、固有値の絶対値と <InlineMath math="1" /> の大小で双曲型を定め、時間 <InlineMath math="1" /> 写像は連続時間の双曲性を保つ（Definition 3.1-3、Proposition 3.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
