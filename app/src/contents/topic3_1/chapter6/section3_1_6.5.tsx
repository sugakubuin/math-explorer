import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GreensIdentities() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">発散定理を、2つのスカラー場の積から作ったベクトル場に適用すると、部分積分の多変数版が得られます。本節では、このグリーンの恒等式と、ラプラス方程式への応用を学びます。以下、<InlineMath math="V" /> は発散定理が使える有界な立体領域、<InlineMath math="S = \partial V" /> はその境界、<InlineMath math="\boldsymbol{n}" /> は外向き単位法線ベクトルとします。関数は <InlineMath math="V" /> とその境界を含む範囲で <InlineMath math="C^2" /> 級とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グリーンの恒等式</h2>
            <p className="leading-relaxed">部分積分は積の微分公式から導きました。多変数でも同じです。</p>

            <ContentBox type="definition" title="Definition 6.5-1 (法線微分)">
                <p>境界 <InlineMath math="S" /> の点で、関数 <InlineMath math="\psi" /> の外向き法線方向の方向微分を<b>法線微分（normal derivative）</b>という。</p>
                <BlockMath math="\frac{\partial \psi}{\partial n} = \nabla \psi \cdot \boldsymbol{n}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (球面での法線微分)">
                <p>原点中心の球面では <InlineMath math="\boldsymbol{n} = \boldsymbol{r}/r" /> なので、法線微分は半径方向の微分 <InlineMath math="\partial \psi / \partial r" /> である。<InlineMath math="\psi = r^2" /> ならば値は <InlineMath math="2r" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ラプラシアンを <InlineMath math="\Delta = \nabla \cdot \nabla" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (グリーンの恒等式)">
                <p>(1) 第一恒等式。</p>
                <BlockMath math="\begin{aligned} &\iiint_V (\varphi \Delta \psi + \nabla \varphi \cdot \nabla \psi)\, dV \\ &\quad = \iint_S \varphi \frac{\partial \psi}{\partial n}\, dS \end{aligned}" />
                <p>(2) 第二恒等式。</p>
                <BlockMath math="\begin{aligned} &\iiint_V (\varphi \Delta \psi - \psi \Delta \varphi)\, dV \\ &\quad = \iint_S \Bigl( \varphi \frac{\partial \psi}{\partial n} - \psi \frac{\partial \varphi}{\partial n} \Bigr) dS \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 積の微分公式より <InlineMath math="\nabla \cdot (\varphi \nabla \psi) = \nabla \varphi \cdot \nabla \psi + \varphi \Delta \psi" /> である。ベクトル場 <InlineMath math="\varphi \nabla \psi" /> に発散定理を適用する。境界では <InlineMath math="(\varphi \nabla \psi) \cdot \boldsymbol{n} = \varphi\, \partial \psi / \partial n" /> である。</p>
                <p>(2) (1) の式から、<InlineMath math="\varphi" /> と <InlineMath math="\psi" /> を入れ替えた式を引く。<InlineMath math="\nabla \varphi \cdot \nabla \psi" /> の項が打ち消し合う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\varphi = 1" /> とすると、<InlineMath math="\iiint \Delta \psi\, dV = \iint \partial \psi / \partial n\, dS" /> となります。内部の湧き出しの総量が、境界を通る流束に等しいという式です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">第一恒等式は、一方の関数の微分を他方に移し替える公式と読むことができます。その代わりに、境界の上の積分が現れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ラプラス方程式の解の一意性</h2>
            <p className="leading-relaxed"><InlineMath math="\Delta u = 0" /> を満たす関数を調和関数といいます。恒等式を使うと、境界の値だけで解が決まることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (一意性)">
                <p><InlineMath math="V" /> が連結であるとし、<InlineMath math="u_1, u_2" /> がともに <InlineMath math="V" /> で <InlineMath math="\Delta u = f" /> を満たすとする。</p>
                <p>(1) 境界で <InlineMath math="u_1 = u_2" /> ならば、<InlineMath math="V" /> 全体で <InlineMath math="u_1 = u_2" /> である。</p>
                <p>(2) 境界で法線微分が等しければ、<InlineMath math="u_1 - u_2" /> は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = u_1 - u_2" /> は <InlineMath math="\Delta w = 0" /> を満たす。第一恒等式で <InlineMath math="\varphi = \psi = w" /> とすると次を得る。</p>
                <BlockMath math="\iiint_V |\nabla w|^2\, dV = \iint_S w \frac{\partial w}{\partial n}\, dS" />
                <p>(1) でも (2) でも右辺は <InlineMath math="0" /> である。左辺の被積分関数は連続で <InlineMath math="0" /> 以上なので、<InlineMath math="\nabla w = \boldsymbol{0}" /> となる。<InlineMath math="V" /> は連結なので <InlineMath math="w" /> は定数である。(1) では境界で <InlineMath math="w = 0" /> なので <InlineMath math="w = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(1) の型の境界条件をディリクレ条件、(2) の型をノイマン条件といいます。ノイマン問題が解をもつには、<InlineMath math="\varphi = 1" /> の式から <InlineMath math="\iiint f\, dV = \iint \partial u / \partial n\, dS" /> が必要です。</p>

            <ContentBox type="example" title="Example 6.5-2 (境界値から定まる解)">
                <p>単位球で <InlineMath math="\Delta u = 6" />、境界で <InlineMath math="u = 1" /> を満たす関数を求める。<InlineMath math="u = r^2" /> は <InlineMath math="\Delta u = 6" /> と境界条件を満たす。Theorem 6.5-2 (1) より、解はこれだけである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">一意性の証明は、解を具体的に求めずに、積分の等式だけから結論を導くところに特徴があります。</p>
            <p className="leading-relaxed">同じ考え方は、ほかの方程式の解の一意性を示すときにも使われます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本解と表現公式</h2>
            <p className="leading-relaxed">第二恒等式の <InlineMath math="\psi" /> に、1点で特異な調和関数を選ぶと、関数の値が積分で表せます。</p>

            <ContentBox type="definition" title="Definition 6.5-2 (ラプラシアンの基本解)">
                <p>点 <InlineMath math="\boldsymbol{a}" /> に対し、次の関数を3次元のラプラシアンの<b>基本解（fundamental solution）</b>という。<InlineMath math="\boldsymbol{x} \neq \boldsymbol{a}" /> で <InlineMath math="\Delta G = 0" /> を満たす。</p>
                <BlockMath math="G(\boldsymbol{x}) = \frac{1}{4\pi |\boldsymbol{x} - \boldsymbol{a}|}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-3 (調和性の確認)">
                <p><InlineMath math="\rho = |\boldsymbol{x} - \boldsymbol{a}|" /> とおくと、球対称な関数のラプラシアンは <InlineMath math="(\rho^2 g')' / \rho^2" /> である。<InlineMath math="g = 1/\rho" /> では <InlineMath math="\rho^2 g' = -1" /> が定数なので、<InlineMath math="\Delta g = 0" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">原点付近だけをくり抜いて第二恒等式を使います。</p>

            <ContentBox type="theorem" title="Theorem 6.5-3 (グリーンの表現公式)">
                <p><InlineMath math="\boldsymbol{a}" /> が <InlineMath math="V" /> の内部の点ならば、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} u(\boldsymbol{a}) &= \iint_S \Bigl( G \frac{\partial u}{\partial n} - u \frac{\partial G}{\partial n} \Bigr) dS \\ &\quad - \iiint_V G\, \Delta u\, dV \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{a}" /> を中心とする半径 <InlineMath math="\varepsilon" /> の小球 <InlineMath math="B" /> を除いた領域に、第二恒等式を <InlineMath math="\varphi = u" />、<InlineMath math="\psi = G" /> として適用する。<InlineMath math="\Delta G = 0" /> なので、左辺は <InlineMath math="-\iiint G \Delta u\, dV" /> の積分範囲を <InlineMath math="V \setminus B" /> にしたものになる。</p>
                <p>小球面では、外向き法線は <InlineMath math="\boldsymbol{a}" /> の方を向くので <InlineMath math="\partial G / \partial n = 1/(4\pi \varepsilon^2)" /> である。よって小球面上の <InlineMath math="u\, \partial G/\partial n" /> の積分は、<InlineMath math="u" /> の球面平均であり、<InlineMath math="\varepsilon \to 0" /> で <InlineMath math="u(\boldsymbol{a})" /> に収束する。<InlineMath math="G\, \partial u/\partial n" /> の積分は <InlineMath math="\varepsilon" /> の定数倍で抑えられて <InlineMath math="0" /> に収束する。<InlineMath math="G" /> は可積分なので、体積積分は <InlineMath math="V" /> 全体の値に収束する。整理すれば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">調和関数の値は、境界の値と法線微分だけで決まることがわかりました。</p>

            <ContentBox type="corollary" title="Corollary 6.5-1 (球面平均値の性質)">
                <p><InlineMath math="u" /> が調和で、中心 <InlineMath math="\boldsymbol{a}" /> 半径 <InlineMath math="R" /> の球が定義域に含まれるならば、<InlineMath math="u(\boldsymbol{a})" /> は球面上の <InlineMath math="u" /> の平均値に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>表現公式を球に適用する。球面上で <InlineMath math="G = 1/(4\pi R)" /> は定数なので、第1項は <InlineMath math="\iint \partial u/\partial n\, dS = \iiint \Delta u\, dV = 0" /> の定数倍で消える。<InlineMath math="\partial G / \partial n = -1/(4\pi R^2)" /> なので、残るのは <InlineMath math="u" /> の球面平均である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">平均値の性質から、調和関数が内部で最大値をとれないこと（最大値原理）も導けます。</p>

            <ContentBox type="remark" title="静電気学との対応">
                <p>基本解 <InlineMath math="G" /> は、点 <InlineMath math="\boldsymbol{a}" /> に置いた単位の点電荷がつくる電位（定数を除く）です。表現公式は、電位が領域内の電荷と境界上の面電荷で再現できることを述べています。境界の項を1つに減らすように <InlineMath math="G" /> を修正したものがグリーン関数です（微分方程式）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>グリーンの恒等式は、発散定理から得られる部分積分の公式である。</li>
                    <li>ポアソン方程式の解は、ディリクレ条件で一意、ノイマン条件で定数を除き一意である。</li>
                    <li>基本解を使うと、関数の値が境界積分と体積積分で表せる。</li>
                    <li>調和関数は、球面平均値の性質をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
