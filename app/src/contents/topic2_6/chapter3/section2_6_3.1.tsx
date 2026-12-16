import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LinearEquationsAndSolutionSpace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 2 では、一般の1階方程式について解の存在と一意性を調べました。Chapter 3 では、未知関数とその導関数について1次式になっている線形微分方程式に話を絞ります。線形方程式の解全体はベクトル空間をなすので、線形代数学の道具がそのまま使えます。本節では、重ね合わせの原理と、解空間の次元が方程式の階数に等しいという基本定理を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="n" /> 階線形常微分方程式</h2>

            <p>
                §1.2 では1階の線形方程式を扱いました。これを高階に一般化します。物理に現れるばね・おもり系や電気回路の方程式の多くは、2階の線形方程式です。
            </p>

            <ContentBox type="definition" title={<span>Definition 3.1-1 (<InlineMath math="n" /> 階線形常微分方程式)</span>}>
                <p><InlineMath math="I" /> を区間とし、<InlineMath math="p_0(x), \ldots, p_{n-1}(x)" />、<InlineMath math="q(x)" /> を <InlineMath math="I" /> 上の連続関数とする。方程式</p>
                <BlockMath math="\begin{aligned} &y^{(n)} + p_{n-1}(x)y^{(n-1)} + \cdots + p_1(x)y' + p_0(x)y \\ &\quad = q(x) \end{aligned}" />
                <p className="mt-2">を<b><InlineMath math="n" /> 階線形常微分方程式（linear ODE of order <InlineMath math="n" />）</b>という。<InlineMath math="I" /> 上の <InlineMath math="n" /> 回微分可能な関数 <InlineMath math="y" /> に対し、左辺を <InlineMath math="L[y]" /> と書き、<InlineMath math="L" /> を<b>線形微分作用素（linear differential operator）</b>という。<InlineMath math="q" /> が恒等的に 0 のとき方程式 <InlineMath math="L[y] = 0" /> を<b>斉次</b>、そうでないとき<b>非斉次</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (変数係数の2階方程式)">
                <p><InlineMath math="x^2y'' + xy' - y = 0" /> を区間 <InlineMath math="I = (0, \infty)" /> で考えると、<InlineMath math="x^2" /> で割って</p>
                <BlockMath math="y'' + \frac{1}{x}y' - \frac{1}{x^2}y = 0" />
                <p className="mt-2">と書けるので、<InlineMath math="p_1 = 1/x" />、<InlineMath math="p_0 = -1/x^2" /> の2階斉次線形方程式である。<InlineMath math="y = x" /> を代入すると <InlineMath math="0 + 1/x - 1/x = 0" />、<InlineMath math="y = 1/x" /> を代入すると <InlineMath math="y' = -1/x^2" />、<InlineMath math="y'' = 2/x^3" /> より</p>
                <BlockMath math="\frac{2}{x^3} - \frac{1}{x^3} - \frac{1}{x^3} = 0" />
                <p className="mt-2">となるので、<InlineMath math="x" /> と <InlineMath math="1/x" /> はどちらも <InlineMath math="I" /> 上の解である。</p>

            </ContentBox>

            <p>
                Definition 3.1-1 では最高階の係数を 1 にそろえました。Example 3.1-1 のように最高階の係数が <InlineMath math="x^2" /> のときは、それが 0 にならない区間で割って考えます。以下の議論では、線形方程式の初期値問題が解をもつことを使います。
            </p>

            <ContentBox type="remark" title="線形方程式の存在と一意性">
                <p>係数 <InlineMath math="p_k" /> と <InlineMath math="q" /> が区間 <InlineMath math="I" /> 上で連続ならば、<InlineMath math="x_0 \in I" /> と任意の値 <InlineMath math="\eta_0, \ldots, \eta_{n-1}" /> に対し、初期条件 <InlineMath math="y^{(k)}(x_0) = \eta_k" />（<InlineMath math="0 \leq k \leq n - 1" />）をみたす解が <InlineMath math="I" /> 全体でただ一つ存在します。これは Corollary 3.4-2 で証明します。その証明は Chapter 2 の方法だけを使い、§3.1〜§3.3 の結果には依存しないので、ここで先に使っても循環論法にはなりません。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">重ね合わせの原理</h2>

            <p>
                線形方程式の最も重要な性質は、解を足し合わせたり定数倍したりしても、斉次方程式の解であり続けることです。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (重ね合わせの原理)">
                <p><InlineMath math="L" /> を Definition 3.1-1 の線形微分作用素とする。</p>
                <p className="mt-2">(1) <InlineMath math="I" /> 上の <InlineMath math="n" /> 回微分可能な関数 <InlineMath math="y_1" />、<InlineMath math="y_2" /> と実数 <InlineMath math="c_1" />、<InlineMath math="c_2" /> に対し</p>
                <BlockMath math="L[c_1y_1 + c_2y_2] = c_1L[y_1] + c_2L[y_2]" />
                <p className="mt-2">が成り立つ。</p>
                <p className="mt-2">(2) 斉次方程式 <InlineMath math="L[y] = 0" /> の解の線形結合は、再び <InlineMath math="L[y] = 0" /> の解である。</p>
                <p className="mt-2">(3) <InlineMath math="y_1" />、<InlineMath math="y_2" /> が非斉次方程式 <InlineMath math="L[y] = q" /> の解ならば、<InlineMath math="y_1 - y_2" /> は斉次方程式 <InlineMath math="L[y] = 0" /> の解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 微分は線形なので、各 <InlineMath math="k" /> について <InlineMath math="(c_1y_1 + c_2y_2)^{(k)} = c_1y_1^{(k)} + c_2y_2^{(k)}" /> である。これに <InlineMath math="p_k(x)" /> を掛けて <InlineMath math="k = 0, \ldots, n" />（<InlineMath math="p_n = 1" />）について足し合わせると、<InlineMath math="L[c_1y_1 + c_2y_2] = c_1L[y_1] + c_2L[y_2]" /> を得る。</p>
                <p className="mt-2">(2) <InlineMath math="L[y_1] = L[y_2] = 0" /> ならば、(1) より <InlineMath math="L[c_1y_1 + c_2y_2] = 0" /> である。</p>
                <p className="mt-2">(3) (1) より <InlineMath math="L[y_1 - y_2] = L[y_1] - L[y_2] = q - q = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                重ね合わせの原理は線形性から直接従いますが、非線形の方程式では成り立ちません。両者を比べてみましょう。
            </p>

            <ContentBox type="example" title="Example 3.1-2 (線形と非線形の比較)">
                <p>(1) <InlineMath math="y'' + y = 0" /> の解 <InlineMath math="\cos x" />、<InlineMath math="\sin x" />（Example 1.1-1）に対し、<InlineMath math="y = c_1\cos x + c_2\sin x" /> とすると</p>
                <BlockMath math="y'' + y = (-c_1\cos x - c_2\sin x) + (c_1\cos x + c_2\sin x) = 0" />
                <p className="mt-2">となり、線形結合も解である。</p>
                <p className="mt-2">(2) 非線形方程式 <InlineMath math="y' = y^2" /> の解 <InlineMath math="y = 1/(1 - x)" />（<InlineMath math="x < 1" />）の2倍 <InlineMath math="z = 2/(1 - x)" /> を考えると、<InlineMath math="z' = 2/(1 - x)^2" />、<InlineMath math="z^2 = 4/(1 - x)^2" /> であり、<InlineMath math="z' \neq z^2" /> である。よって <InlineMath math="z" /> は解でなく、重ね合わせの原理は成り立たない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解空間の構造</h2>

            <p>
                Theorem 3.1-1 (2) より、斉次方程式の解全体は <InlineMath math="I" /> 上の関数のなすベクトル空間の部分空間になります。この部分空間の次元を決定するのが本節の主定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (解空間の次元)">
                <p><InlineMath math="I" /> 上の <InlineMath math="n" /> 階斉次線形方程式 <InlineMath math="L[y] = 0" /> の解全体を <InlineMath math="S" /> とし、<InlineMath math="x_0 \in I" /> を一つ固定する。写像 <InlineMath math="\Psi : S \to \mathbb{R}^n" /> を</p>
                <BlockMath math="\Psi(y) = \bigl(y(x_0), y'(x_0), \ldots, y^{(n-1)}(x_0)\bigr)" />
                <p className="mt-2">で定めると、<InlineMath math="\Psi" /> は線形同型写像である。特に <InlineMath math="S" /> は <InlineMath math="n" /> 次元の実ベクトル空間である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> は Theorem 3.1-1 (2) によりベクトル空間であり、微分と点での値をとる操作は線形なので <InlineMath math="\Psi" /> は線形写像である。</p>
                <p className="mt-2">（単射）<InlineMath math="\Psi(y) = \boldsymbol{0}" /> とすると、<InlineMath math="y" /> は初期条件 <InlineMath math="y^{(k)}(x_0) = 0" />（<InlineMath math="0 \leq k \leq n - 1" />）をみたす解である。定数関数 0 も同じ初期条件をみたす解なので、Corollary 3.4-2 の一意性より <InlineMath math="y = 0" /> である。よって <InlineMath math="\ker\Psi = \{0\}" /> であり、<InlineMath math="\Psi" /> は単射である。</p>
                <p className="mt-2">（全射）任意の <InlineMath math="(\eta_0, \ldots, \eta_{n-1}) \in \mathbb{R}^n" /> に対し、Corollary 3.4-2 の存在定理より、初期条件 <InlineMath math="y^{(k)}(x_0) = \eta_k" /> をみたす解 <InlineMath math="y \in S" /> が <InlineMath math="I" /> 全体で存在する。このとき <InlineMath math="\Psi(y) = (\eta_0, \ldots, \eta_{n-1})" /> であり、<InlineMath math="\Psi" /> は全射である。</p>
                <p className="mt-2">したがって <InlineMath math="\Psi" /> は線形同型写像であり、<InlineMath math="\dim S = \dim\mathbb{R}^n = n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                同型写像 <InlineMath math="\Psi" /> によって、解の一次独立性は <InlineMath math="\mathbb{R}^n" /> のベクトルの一次独立性に翻訳されます。具体例で確かめてみましょう。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-3 (<InlineMath math="y'' - y = 0" /> の解空間)</span>}>
                <p><InlineMath math="y'' - y = 0" /> を <InlineMath math="I = \mathbb{R}" /> で考え、<InlineMath math="x_0 = 0" /> とする。<InlineMath math="e^x" />、<InlineMath math="e^{-x}" /> はともに解であり</p>
                <BlockMath math="\Psi(e^x) = (1, 1), \quad \Psi(e^{-x}) = (1, -1)" />
                <p className="mt-2">である。この2つのベクトルは一次独立なので、<InlineMath math="e^x" /> と <InlineMath math="e^{-x}" /> は2次元の解空間 <InlineMath math="S" /> の基底をなす。</p>
                <p className="mt-2"><InlineMath math="\cosh x = (e^x + e^{-x})/2" />、<InlineMath math="\sinh x = (e^x - e^{-x})/2" /> も解であり、<InlineMath math="\Psi(\cosh x) = (1, 0)" />、<InlineMath math="\Psi(\sinh x) = (0, 1)" /> は <InlineMath math="\mathbb{R}^2" /> の標準基底である。よって <InlineMath math="\{\cosh x, \sinh x\}" /> も <InlineMath math="S" /> の基底である。</p>

            </ContentBox>

            <p>
                基底の取り方は一通りではありませんが、どの基底も <InlineMath math="n" /> 個の解からなる点は変わりません。
            </p>

            <ContentBox type="remark" title={<span>次元が <InlineMath math="n" /> であることの意義</span>}>
                <p>解空間が <InlineMath math="n" /> 次元であることから、<InlineMath math="n" /> 個の一次独立な解 <InlineMath math="\phi_1, \ldots, \phi_n" /> を見つければ、すべての解が <InlineMath math="c_1\phi_1 + \cdots + c_n\phi_n" /> と書けることがわかります。<InlineMath math="n" /> 階の方程式の一般解が <InlineMath math="n" /> 個の任意定数を含む（Definition 1.1-2）ことの、厳密な裏づけです。逆に、<InlineMath math="n" /> 個より少ない解ではすべての解を表せず、<InlineMath math="n" /> 個より多い解は必ず一次従属になります。一次独立性を具体的に判定する方法は、§3.2 のロンスキアンで与えます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「斉次線形方程式と解空間」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「ロンスキアンと基本解系」を扱います。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> 階線形方程式は <InlineMath math="L[y] = y^{(n)} + p_{n-1}y^{(n-1)} + \cdots + p_0y = q" /> と書け、<InlineMath math="L" /> は線形写像である。</li>
                    <li>斉次方程式の解の線形結合は解であり、非斉次方程式の二つの解の差は斉次方程式の解である（Theorem 3.1-1）。</li>
                    <li>斉次方程式の解空間は <InlineMath math="n" /> 次元であり、解に初期値ベクトルを対応させる写像は線形同型である（Theorem 3.1-2）。</li>
                    <li>非線形方程式では重ね合わせの原理は成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
