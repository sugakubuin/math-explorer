import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InitialValueProblems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 1 では、特別な形の方程式を積分の計算で解きました。しかし、たいていの微分方程式は解を式で書き表すことができません。そこで Chapter 2 では視点を変え、「解が存在するか」「解はただ一つか」という問いを、方程式の形によらない一般論として調べます。本節ではその出発点として、初期値問題を定式化し、解が定義される区間の広さについて考えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">初期値問題</h2>

            <p>
                物体の運動では、運動の法則と「最初の位置」が与えられれば、その後の運動が決まると考えます。微分方程式でこれに当たるのが、方程式に初期条件を組み合わせた初期値問題です。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (初期値問題)">
                <p><InlineMath math="D" /> を平面の部分集合、<InlineMath math="f : D \to \mathbb{R}" /> を連続関数とし、<InlineMath math="(x_0, y_0) \in D" /> とする。方程式と条件の組</p>
                <BlockMath math="y' = f(x, y), \quad y(x_0) = y_0" />
                <p className="mt-2">を<b>初期値問題（initial value problem, IVP）</b>または<b>コーシー問題（Cauchy problem）</b>といい、<InlineMath math="y(x_0) = y_0" /> を<b>初期条件（initial condition）</b>という。</p>
                <p className="mt-2"><InlineMath math="x_0" /> を含む区間 <InlineMath math="I" /> 上の微分可能な関数 <InlineMath math="\phi" /> が、すべての <InlineMath math="x \in I" /> で <InlineMath math="(x, \phi(x)) \in D" /> かつ <InlineMath math="\phi'(x) = f(x, \phi(x))" /> をみたし、さらに</p>
                <BlockMath math="\phi(x_0) = y_0" />
                <p>をみたすとき、<InlineMath math="\phi" /> をこの初期値問題の <InlineMath math="I" /> 上の<b>解</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (解がただ一つであることの確認)">
                <p>初期値問題 <InlineMath math="y' = y" />、<InlineMath math="y(0) = 2" /> を考える。<InlineMath math="\phi(x) = 2e^x" /> は <InlineMath math="\phi' = 2e^x = \phi" />、<InlineMath math="\phi(0) = 2" /> をみたすので、<InlineMath math="\mathbb{R}" /> 上の解である。</p>
                <p className="mt-2">逆に、<InlineMath math="\psi" /> を区間 <InlineMath math="I \ni 0" /> 上の任意の解とすると</p>
                <BlockMath math="\left(\psi(x)e^{-x}\right)' = (\psi'(x) - \psi(x))e^{-x} = 0" />
                <p className="mt-2">であるから、<InlineMath math="\psi(x)e^{-x}" /> は定数であり、<InlineMath math="x = 0" /> での値 <InlineMath math="2" /> に等しい。よって <InlineMath math="I" /> 上で <InlineMath math="\psi = 2e^x" /> となり、解は <InlineMath math="I" /> 上で <InlineMath math="\phi" /> と一致する。</p>

            </ContentBox>

            <p>
                Example 2.1-1 では、解がただ一つであることを積分因子の議論で直接示せました。一般の <InlineMath math="f" /> でこれをどう保証するかが、§2.3 の一意性定理の課題です。
            </p>

            <ContentBox type="remark" title="正規形と高階の方程式">
                <p><InlineMath math="y' = f(x, y)" /> のように導関数について解かれた形を正規形といいます。§1.5 のクレロー方程式のように正規形に解けない方程式もあり、その場合は解の一意性が成り立たないことがあります。また、<InlineMath math="n" /> 階の方程式 <InlineMath math="y^{(n)} = f(x, y, \ldots, y^{(n-1)})" /> は、<InlineMath math="(y, y', \ldots, y^{(n-1)})" /> をまとめたベクトルについての1階の連立方程式に書き換えられます（§3.4、§6.1）。そのため、1階の方程式の理論が基本になります。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所解と大域解</h2>

            <p>
                方程式の右辺 <InlineMath math="f" /> がある範囲全体で定義されていても、解がその範囲全体で定義されるとは限りません。解の定義域の広さを区別するために、次の用語を用います。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 (局所解と大域解)">
                <p>初期値問題の解で、<InlineMath math="x_0" /> を含む何らかの区間（小さくてもよい）上で定義されたものを<b>局所解（local solution）</b>という。<InlineMath math="f" /> が <InlineMath math="J \times \mathbb{R}" />（<InlineMath math="J" /> は区間）上で定義されているとき、<InlineMath math="J" /> 全体で定義された解を<b>大域解（global solution）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (大域解が存在しない例)">
                <p><InlineMath math="f(x, y) = y^2" /> は <InlineMath math="\mathbb{R} \times \mathbb{R}" /> 上で定義された連続関数である。初期値問題 <InlineMath math="y' = y^2" />、<InlineMath math="y(0) = 1" /> について、<InlineMath math="\phi(x) = 1/(1 - x)" /> は区間 <InlineMath math="(-\infty, 1)" /> 上の解である。実際 <InlineMath math="\phi'(x) = 1/(1 - x)^2 = \phi(x)^2" /> である。</p>
                <p className="mt-2">この初期値問題には <InlineMath math="\mathbb{R}" /> 上の大域解が存在しないことを示す。<InlineMath math="\psi" /> を区間 <InlineMath math="I \ni 0" /> 上の解とし、<InlineMath math="[0, 1] \subset I" /> と仮定して矛盾を導く。<InlineMath math="s" /> を、<InlineMath math="[0, x]" /> 上で <InlineMath math="\psi > 0" /> となる <InlineMath math="x \in [0, 1]" /> の上限とする。<InlineMath math="\psi(0) = 1 > 0" /> と連続性より <InlineMath math="s > 0" /> である。<InlineMath math="0 \leq t < s" /> では <InlineMath math="\psi(t) > 0" /> なので</p>
                <BlockMath math="\left(\frac{1}{\psi(t)}\right)' = -\frac{\psi'(t)}{\psi(t)^2} = -1" />
                <p className="mt-2">となり、<InlineMath math="1/\psi(t) = 1 - t" />、すなわち <InlineMath math="\psi(t) = 1/(1 - t)" /> である。</p>
                <p className="mt-2"><InlineMath math="s < 1" /> ならば、連続性より <InlineMath math="\psi(s) = 1/(1 - s) > 0" /> であり、<InlineMath math="s" /> の少し右でも <InlineMath math="\psi > 0" /> となって <InlineMath math="s" /> が上限であることに反する。よって <InlineMath math="s = 1" /> であり、<InlineMath math="[0, 1)" /> 上で <InlineMath math="\psi(t) = 1/(1 - t)" /> となる。しかし <InlineMath math="\psi" /> は有界閉区間 <InlineMath math="[0, 1]" /> 上で連続なので有界であり、<InlineMath math="t \to 1" /> で <InlineMath math="1/(1 - t) \to \infty" /> となることに矛盾する。したがって、どの解の定義区間も <InlineMath math="[0, 1]" /> を含まず、大域解は存在しない。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (大域解が存在する例)">
                <p><InlineMath math="y' = -2xy" />、<InlineMath math="y(0) = y_0" /> を考える。<InlineMath math="\phi(x) = y_0e^{-x^2}" /> は</p>
                <BlockMath math="\phi'(x) = -2xy_0e^{-x^2} = -2x\phi(x)" />
                <p className="mt-2">をみたし、<InlineMath math="\phi(0) = y_0" /> であるから、<InlineMath math="\mathbb{R}" /> 全体で定義された大域解である。この方程式は線形であり、§3.4 で見るように、係数が連続な区間全体で解が存在することが一般に保証される。</p>

            </ContentBox>

            <p>
                Example 2.1-2 と Example 2.1-3 の違いは、右辺が <InlineMath math="y" /> について2次式か1次式かという点にあります。この違いが解の振る舞いに与える影響を補足しておきます。
            </p>

            <ContentBox type="remark" title="有限時間爆発">
                <p>Example 2.1-2 の現象を有限時間爆発（blow-up）といいます。<InlineMath math="y' = y^2" />、<InlineMath math="y(0) = y_0 > 0" /> の解は <InlineMath math="y = y_0/(1 - y_0x)" /> であり、爆発する時刻は <InlineMath math="x = 1/y_0" /> です。初期値が大きいほど早く爆発するので、解の存在区間は初期値に依存します。<InlineMath math="y" /> が大きくなるほど増加の速さ <InlineMath math="y^2" /> がさらに大きくなるという「正のフィードバック」が原因です。§3.4 では、どのような場合に解が延長でき、どのような場合に爆発が起こりうるかを調べます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「初期値問題の設定」を学びました。大切な点を次に整理します。続く §2.2 では「リプシッツ条件」に進みます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>初期値問題は <InlineMath math="y' = f(x, y)" /> と <InlineMath math="y(x_0) = y_0" /> の組であり、解は <InlineMath math="x_0" /> を含む区間上の微分可能な関数である。</li>
                    <li><InlineMath math="x_0" /> の近くでだけ定義された解を局所解、<InlineMath math="f" /> の定義域の区間全体で定義された解を大域解という。</li>
                    <li><InlineMath math="y' = y^2" /> のように右辺が全域で滑らかでも、解は有限の <InlineMath math="x" /> で爆発しうる。</li>
                    <li>線形方程式 <InlineMath math="y' = -2xy" /> の解は大域解である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
