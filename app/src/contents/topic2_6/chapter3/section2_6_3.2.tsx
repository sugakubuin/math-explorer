import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WronskianAndFundamentalSystems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.1 で、<InlineMath math="n" /> 階斉次線形方程式の解空間が <InlineMath math="n" /> 次元であることを示しました。すると、与えられた <InlineMath math="n" /> 個の解が一次独立かどうか、つまり基底になっているかどうかを判定する方法が必要になります。本節では、この判定に使うロンスキアンを導入し、その値が方程式の係数だけで決まる変化をすることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロンスキアンの定義</h2>

            <p>
                関数の一次独立性は、関数の値だけでなく導関数の値まで並べた行列で調べることができます。その行列式に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (ロンスキアン)">
                <p>区間 <InlineMath math="I" /> 上の <InlineMath math="n - 1" /> 回微分可能な関数 <InlineMath math="\phi_1, \ldots, \phi_n" /> に対し、</p>
                <BlockMath math="W[\phi_1, \ldots, \phi_n](x) = \det\begin{pmatrix} \phi_1(x) & \cdots & \phi_n(x) \\ \phi_1'(x) & \cdots & \phi_n'(x) \\ \vdots & & \vdots \\ \phi_1^{(n-1)}(x) & \cdots & \phi_n^{(n-1)}(x) \end{pmatrix}" />
                <p className="mt-2">を<b>ロンスキアン（Wronskian、ロンスキー行列式）</b>という。関数が明らかなときは単に <InlineMath math="W(x)" /> と書く。行列式をとる前の行列を<b>ロンスキー行列</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (ロンスキアンの計算)">
                <p>(1) <InlineMath math="W[e^x, e^{-x}] = e^x \cdot (-e^{-x}) - e^{-x} \cdot e^x = -2" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="W[\cos x, \sin x] = \cos x \cdot \cos x - \sin x \cdot (-\sin x) = 1" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="1" />、<InlineMath math="x" />、<InlineMath math="x^2" /> のロンスキー行列は上三角行列で</p>
                <BlockMath math="W[1, x, x^2] = \det\begin{pmatrix} 1 & x & x^2 \\ 0 & 1 & 2x \\ 0 & 0 & 2 \end{pmatrix} = 2" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                ロンスキアンは、関数の組から作られる一つの関数です。次の項で、その値と一次独立性の関係を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロンスキアンと一次独立性</h2>

            <p>
                まず、方程式の解であるかどうかに関係なく成り立つ判定法を示します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (ロンスキアンによる独立性の十分条件)">
                <p><InlineMath math="\phi_1, \ldots, \phi_n" /> を区間 <InlineMath math="I" /> 上の <InlineMath math="n - 1" /> 回微分可能な関数とする。ある <InlineMath math="x_0 \in I" /> で <InlineMath math="W[\phi_1, \ldots, \phi_n](x_0) \neq 0" /> ならば、<InlineMath math="\phi_1, \ldots, \phi_n" /> は <InlineMath math="I" /> 上で一次独立である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実数 <InlineMath math="c_1, \ldots, c_n" /> について、<InlineMath math="I" /> 上で <InlineMath math="c_1\phi_1 + \cdots + c_n\phi_n = 0" /> が成り立つとする。この恒等式を <InlineMath math="j" /> 回微分して <InlineMath math="x = x_0" /> を代入すると、<InlineMath math="j = 0, 1, \ldots, n - 1" /> について</p>
                <BlockMath math="c_1\phi_1^{(j)}(x_0) + \cdots + c_n\phi_n^{(j)}(x_0) = 0" />
                <p className="mt-2">を得る。これは、<InlineMath math="x_0" /> でのロンスキー行列を係数とする <InlineMath math="c = (c_1, \ldots, c_n)" /> の斉次連立1次方程式である。係数行列の行列式 <InlineMath math="W(x_0)" /> は 0 でないので、解は <InlineMath math="c = \boldsymbol{0}" /> に限る。よって <InlineMath math="\phi_1, \ldots, \phi_n" /> は一次独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題の逆は一般の関数では成り立ちません。ロンスキアンが恒等的に 0 でも一次独立な例があります。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (逆が成り立たない例)">
                <p><InlineMath math="\phi_1(x) = x^3" />、<InlineMath math="\phi_2(x) = |x|^3" /> を <InlineMath math="\mathbb{R}" /> 上で考える。<InlineMath math="\phi_2" /> は <InlineMath math="C^2" /> 級で <InlineMath math="\phi_2'(x) = 3x|x|" /> であるから</p>
                <BlockMath math="\begin{aligned} W(x) &= x^3 \cdot 3x|x| - |x|^3 \cdot 3x^2 \\ &= 3x^2|x|\,(x^2 - |x|^2) = 0 \end{aligned}" />
                <p className="mt-2">がすべての <InlineMath math="x" /> で成り立つ。一方、<InlineMath math="c_1x^3 + c_2|x|^3 = 0" /> に <InlineMath math="x = 1" /> と <InlineMath math="x = -1" /> を代入すると <InlineMath math="c_1 + c_2 = 0" />、<InlineMath math="-c_1 + c_2 = 0" /> となり、<InlineMath math="c_1 = c_2 = 0" /> である。よって <InlineMath math="\phi_1" />、<InlineMath math="\phi_2" /> は一次独立である。</p>

            </ContentBox>

            <p>
                ところが、同じ斉次線形方程式の解どうしであれば、逆も成り立ちます。Example 3.2-2 の二つの関数は、連続な係数をもつ同じ2階斉次線形方程式の解にはなれないということです。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (解のロンスキアンと一次独立性)">
                <p><InlineMath math="\phi_1, \ldots, \phi_n" /> を区間 <InlineMath math="I" /> 上の <InlineMath math="n" /> 階斉次線形方程式 <InlineMath math="L[y] = 0" /> の解とする。次の3条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="\phi_1, \ldots, \phi_n" /> は <InlineMath math="I" /> 上で一次独立である。</p>
                <p className="mt-2">(2) すべての <InlineMath math="x \in I" /> で <InlineMath math="W(x) \neq 0" /> である。</p>
                <p className="mt-2">(3) ある <InlineMath math="x_0 \in I" /> で <InlineMath math="W(x_0) \neq 0" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) ならば (3) は明らかであり、(3) ならば (1) は Proposition 3.2-1 による。</p>
                <p className="mt-2">(1) ならば (2) を示す。<InlineMath math="x \in I" /> を任意にとり、Theorem 3.1-2 の写像 <InlineMath math="\Psi" /> を基準点 <InlineMath math="x" /> で考える。<InlineMath math="\Psi" /> は線形同型写像なので、一次独立な <InlineMath math="\phi_1, \ldots, \phi_n" /> を一次独立なベクトル <InlineMath math="\Psi(\phi_1), \ldots, \Psi(\phi_n)" /> に写す。これらのベクトルは点 <InlineMath math="x" /> でのロンスキー行列の各列であるから、その行列式 <InlineMath math="W(x)" /> は 0 でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Theorem 3.2-1 は、ロンスキアンが「どこでも 0 でないか、恒等的に 0 か」のどちらかであることを意味しています。この事実は、ロンスキアンの具体的な形を求めることでも確かめられます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (アーベルの公式)">
                <p><InlineMath math="\phi_1, \ldots, \phi_n" /> を <InlineMath math="L[y] = 0" /> の解とし、<InlineMath math="W(x) = W[\phi_1, \ldots, \phi_n](x)" /> とする。<InlineMath math="x_0 \in I" /> に対し</p>
                <BlockMath math="W(x) = W(x_0)\exp\left(-\int_{x_0}^{x} p_{n-1}(t)\,dt\right)" />
                <p className="mt-2">が成り立つ。これを<b>アーベルの公式（Abel's formula）</b>または<b>リウヴィルの公式（Liouville's formula）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ロンスキー行列の第 <InlineMath math="i" /> 行を <InlineMath math="\boldsymbol{r}_i = (\phi_1^{(i-1)}, \ldots, \phi_n^{(i-1)})" /> とする。行列式は各行から一つずつ成分をとった積の和なので、積の微分法により、<InlineMath math="W'" /> は「一つの行だけを微分した行列式」の <InlineMath math="n" /> 個の和になる。</p>
                <BlockMath math="W' = \sum_{i=1}^{n}\det(\boldsymbol{r}_1, \ldots, \boldsymbol{r}_i', \ldots, \boldsymbol{r}_n)" />
                <p className="mt-2"><InlineMath math="i < n" /> のとき <InlineMath math="\boldsymbol{r}_i' = \boldsymbol{r}_{i+1}" /> であるから、その行列式は同じ行を二つ含み 0 である。残るのは <InlineMath math="i = n" /> の項である。各 <InlineMath math="\phi_k" /> は解なので <InlineMath math="\displaystyle \phi_k^{(n)} = -\sum_{j=0}^{n-1}p_j\phi_k^{(j)}" />、すなわち <InlineMath math="\displaystyle \boldsymbol{r}_n' = -\sum_{j=0}^{n-1}p_j\boldsymbol{r}_{j+1}" /> である。行列式の多重線形性より</p>
                <BlockMath math="W' = -\sum_{j=0}^{n-1}p_j\det(\boldsymbol{r}_1, \ldots, \boldsymbol{r}_{n-1}, \boldsymbol{r}_{j+1}) = -p_{n-1}W" />
                <p className="mt-2">となる（<InlineMath math="j < n - 1" /> の項は同じ行を二つ含むので 0）。これは <InlineMath math="W" /> についての1階斉次線形方程式なので、Proposition 1.2-1 より <InlineMath math="\displaystyle W(x) = W(x_0)\exp\left(-\int_{x_0}^x p_{n-1}\right)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                アーベルの公式を使うと、解を具体的に知らなくてもロンスキアンの形がわかります。Example 3.1-1 の方程式で確かめましょう。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (アーベルの公式の検証)">
                <p><InlineMath math="y'' + \frac{1}{x}y' - \frac{1}{x^2}y = 0" />（<InlineMath math="x > 0" />）の解 <InlineMath math="x" />、<InlineMath math="1/x" /> のロンスキアンを直接計算すると</p>
                <BlockMath math="W[x, 1/x] = x \cdot \left(-\frac{1}{x^2}\right) - \frac{1}{x} \cdot 1 = -\frac{2}{x}" />
                <p className="mt-2">である。一方 <InlineMath math="p_1 = 1/x" /> であり、<InlineMath math="x_0 = 1" /> としてアーベルの公式を使うと</p>
                <BlockMath math="W(x) = W(1)\exp\left(-\int_1^x \frac{dt}{t}\right) = -2 \cdot \frac{1}{x}" />
                <p className="mt-2">となり、一致する。<InlineMath math="W" /> は <InlineMath math="(0, \infty)" /> 上で 0 にならないので、<InlineMath math="x" /> と <InlineMath math="1/x" /> は一次独立である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本解系</h2>

            <p>
                <InlineMath math="n" /> 次元の解空間の基底に、特別な名前をつけておきます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-2 (基本解系)">
                <p><InlineMath math="n" /> 階斉次線形方程式 <InlineMath math="L[y] = 0" /> の <InlineMath math="n" /> 個の解の組 <InlineMath math="\{\phi_1, \ldots, \phi_n\}" /> で、<InlineMath math="I" /> 上で一次独立なものを<b>基本解系（fundamental system of solutions）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.2-4 (基本解系の例)">
                <p><InlineMath math="y'' - y = 0" /> について、<InlineMath math="W[e^x, e^{-x}] = -2 \neq 0" /> であるから、Theorem 3.2-1 より <InlineMath math="\{e^x, e^{-x}\}" /> は基本解系である。また</p>
                <BlockMath math="W[\cosh x, \sinh x] = \cosh^2 x - \sinh^2 x = 1 \neq 0" />
                <p className="mt-2">であるから、<InlineMath math="\{\cosh x, \sinh x\}" /> も基本解系である。基本解系は一通りではない。</p>

            </ContentBox>

            <p>
                基本解系が見つかれば、方程式のすべての解が手に入ります。このことを定理としてまとめます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-3 (一般解の表示)">
                <p><InlineMath math="n" /> 階斉次線形方程式 <InlineMath math="L[y] = 0" /> には基本解系が存在する。<InlineMath math="\{\phi_1, \ldots, \phi_n\}" /> を基本解系とすると、任意の解 <InlineMath math="y" /> は</p>
                <BlockMath math="y = c_1\phi_1 + \cdots + c_n\phi_n" />
                <p className="mt-2">の形にただ一通りに書ける。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.1-2 の線形同型写像 <InlineMath math="\Psi : S \to \mathbb{R}^n" /> を使い、<InlineMath math="\mathbb{R}^n" /> の標準基底 <InlineMath math="\boldsymbol{e}_1, \ldots, \boldsymbol{e}_n" /> に対して <InlineMath math="\phi_k = \Psi^{-1}(\boldsymbol{e}_k)" /> とおく。同型写像は一次独立性を保つので、<InlineMath math="\phi_1, \ldots, \phi_n" /> は一次独立な解であり、基本解系が存在する。</p>
                <p className="mt-2">一般の基本解系 <InlineMath math="\{\phi_1, \ldots, \phi_n\}" /> は、<InlineMath math="n" /> 次元ベクトル空間 <InlineMath math="S" /> の <InlineMath math="n" /> 個の一次独立な元であるから <InlineMath math="S" /> の基底である。よって任意の <InlineMath math="y \in S" /> は <InlineMath math="\phi_1, \ldots, \phi_n" /> の線形結合としてただ一通りに表される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                実際に初期値問題を解くには、一般解の係数を初期条件から決めます。係数を決める連立方程式の係数行列は、ちょうどロンスキー行列になっています。
            </p>

            <ContentBox type="example" title="Example 3.2-5 (初期値問題の解法)">
                <p><InlineMath math="y'' - y = 0" />、<InlineMath math="y(0) = 1" />、<InlineMath math="y'(0) = 0" /> を解く。一般解 <InlineMath math="y = c_1e^x + c_2e^{-x}" /> に初期条件を代入すると</p>
                <BlockMath math="c_1 + c_2 = 1, \quad c_1 - c_2 = 0" />
                <p className="mt-2">となり、<InlineMath math="c_1 = c_2 = 1/2" /> である。よって解は <InlineMath math="y = (e^x + e^{-x})/2 = \cosh x" /> である。係数行列 <InlineMath math="\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" /> の行列式は <InlineMath math="W(0) = -2 \neq 0" /> であり、そのため係数がただ一通りに決まっている。</p>

            </ContentBox>

            <p>
                最後に、アーベルの公式からわかることを補足しておきます。
            </p>

            <ContentBox type="remark" title="ロンスキアンが 0 にならない理由">
                <p>アーベルの公式より、<InlineMath math="W(x)" /> は <InlineMath math="W(x_0)" /> に指数関数を掛けたものです。指数関数は 0 にならないので、<InlineMath math="W" /> は「すべての点で 0 でない」か「恒等的に 0」のどちらかであり、途中で 0 になることはありません。これは Theorem 3.2-1 の別証明になっています。また、§6.1 では連立方程式の基本解行列についても同じ形の公式（リウヴィルの公式）が成り立つことを見ます。行列式は体積を表すので、この公式は「解の流れが体積を <InlineMath math="\exp(-\int p_{n-1})" /> 倍に伸縮させる」と解釈できます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ロンスキアンと基本解系」の内容を、次にまとめます。続く §3.3 では「非斉次方程式と定数変化法」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ロンスキアン <InlineMath math="W[\phi_1, \ldots, \phi_n]" /> は、関数とその <InlineMath math="n - 1" /> 階までの導関数を並べた行列の行列式である。</li>
                    <li>ある点で <InlineMath math="W \neq 0" /> ならば一次独立である（Proposition 3.2-1）が、一般の関数では逆は成り立たない。</li>
                    <li>同じ斉次方程式の解については、一次独立であることと <InlineMath math="W" /> がある点（どの点でも）で 0 でないことが同値である（Theorem 3.2-1）。</li>
                    <li>アーベルの公式 <InlineMath math="\displaystyle W(x) = W(x_0)\exp(-\int_{x_0}^x p_{n-1})" /> が成り立つ（Theorem 3.2-2）。</li>
                    <li>基本解系は解空間の基底であり、任意の解はその線形結合でただ一通りに書ける（Theorem 3.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
