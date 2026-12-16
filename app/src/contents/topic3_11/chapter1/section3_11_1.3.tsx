import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TransposeMap() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                線形写像 <InlineMath math="f : V \to W" /> があると、<InlineMath math="W" /> 上の線形形式に <InlineMath math="f" /> を先に施すことで <InlineMath math="V" /> 上の線形形式が得られます。この「向きが逆になる」写像が双対写像で、行列でいえば転置にあたります。この節では双対写像を復習し（2-1 線形代数学II §4.3）、零化空間を使って「行列の行階数と列階数は等しい」という事実を基底によらない形で導きます。双対写像は Chapter 4 のプルバックの出発点になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対写像の定義と性質</h2>

            <p className="leading-relaxed">
                <InlineMath math="\psi \in W^*" /> と <InlineMath math="f : V \to W" /> を合成した <InlineMath math="\psi \circ f" /> は <InlineMath math="V" /> から <InlineMath math="K" /> への線形写像、すなわち <InlineMath math="V^*" /> の元です。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (双対写像)">
                <p>線形写像 <InlineMath math="f : V \to W" /> に対し、</p>
                <BlockMath math="f^*(\psi) = \psi \circ f \qquad (\psi \in W^*)" />
                <p>で定まる写像 <InlineMath math="f^* : W^* \to V^*" /> を <InlineMath math="f" /> の<b>双対写像（dual map）</b>または<b>転置写像（transpose）</b>という。<InlineMath math="f^*" /> のほか <InlineMath math="{}^t f" />、<InlineMath math="f^{\mathsf{T}}" /> とも書く。<InlineMath math="W" /> 上の形式を <InlineMath math="V" /> 上に引き戻すことから、<b>引き戻し（pullback）</b>とも呼ぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (双対写像の計算)">
                <p><InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}^3" /> を</p>
                <BlockMath math="f(x, y) = (x + 2y,\ 3x + 4y,\ 5x + 6y)" />
                <p>とし、<InlineMath math="\psi = 2e^1 + e^2 + 3e^3 \in (\mathbb{R}^3)^*" /> とする。このとき</p>
                <BlockMath math="\begin{aligned} (f^*\psi)(x, y) &= \psi(f(x, y)) \\ &= 2(x + 2y) + (3x + 4y) + 3(5x + 6y) \\ &= 20x + 26y \end{aligned}" />
                <p>なので、<InlineMath math="f^*\psi = 20e^1 + 26e^2" /> である（右辺の <InlineMath math="e^1, e^2" /> は <InlineMath math="\mathbb{R}^2" /> の双対基底）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                双対写像は和・スカラー倍・合成と両立しますが、合成の順序は逆になります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (双対写像の性質)">
                <p>線形写像 <InlineMath math="f, g : V \to W" />、<InlineMath math="h : W \to U" /> と <InlineMath math="a, b \in K" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="f^*" /> は線形写像であり、<InlineMath math="(af + bg)^* = af^* + bg^*" />。</p>
                <p className="mt-2">(2) <InlineMath math="(h \circ f)^* = f^* \circ h^*" />、<InlineMath math="(\mathrm{id}_V)^* = \mathrm{id}_{V^*}" />。</p>
                <p className="mt-2">(3) <InlineMath math="f" /> が同型ならば <InlineMath math="f^*" /> も同型で、<InlineMath math="(f^*)^{-1} = (f^{-1})^*" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\psi, \chi \in W^*" />、<InlineMath math="c, d \in K" /> について <InlineMath math="f^*(c\psi + d\chi) = (c\psi + d\chi) \circ f = c\,f^*\psi + d\,f^*\chi" /> である。また <InlineMath math="v \in V" /> で評価すると</p>
                <BlockMath math="\begin{aligned} (af + bg)^*\psi(v) &= \psi(af(v) + bg(v)) \\ &= a\,\psi(f(v)) + b\,\psi(g(v)) \\ &= (af^* + bg^*)\psi(v) \end{aligned}" />
                <p>である。</p>
                <p className="mt-2">(2) <InlineMath math="\chi \in U^*" /> について <InlineMath math="(h \circ f)^*\chi = \chi \circ h \circ f = f^*(h^*\chi)" /> である。また <InlineMath math="(\mathrm{id}_V)^*\varphi = \varphi \circ \mathrm{id}_V = \varphi" /> である。</p>
                <p className="mt-2">(3) (2) より <InlineMath math="f^* \circ (f^{-1})^* = (f^{-1} \circ f)^* = (\mathrm{id}_V)^* = \mathrm{id}_{V^*}" /> であり、同様に <InlineMath math="(f^{-1})^* \circ f^* = \mathrm{id}_{W^*}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表現行列と転置行列</h2>

            <p className="leading-relaxed">
                「転置写像」という名前の由来は、双対基底に関する表現行列が転置行列になることです。以下、<InlineMath math="f" /> の基底 <InlineMath math="e_1, \ldots, e_n" />（<InlineMath math="V" />）と <InlineMath math="f_1, \ldots, f_m" />（<InlineMath math="W" />）に関する表現行列を <InlineMath math="A = (a_{ij})" /> とします。すなわち <InlineMath math="\displaystyle f(e_j) = \sum_i a_{ij} f_i" /> です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (双対写像の表現行列)">
                <p>双対基底 <InlineMath math="f^1, \ldots, f^m" />（<InlineMath math="W^*" />）と <InlineMath math="e^1, \ldots, e^n" />（<InlineMath math="V^*" />）に関する <InlineMath math="f^*" /> の表現行列は、転置行列</p>
                <BlockMath math="A^{\mathsf{T}}" />
                <p>である。すなわち <InlineMath math="\displaystyle f^*(f^i) = \sum_{k=1}^n a_{ik}\, e^k" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f^*(f^i)" /> を <InlineMath math="e_k" /> で評価すると</p>
                <BlockMath math="\begin{aligned} f^*(f^i)(e_k) &= f^i(f(e_k)) = f^i\Bigl(\sum_l a_{lk} f_l\Bigr) \\ &= a_{ik} \end{aligned}" />
                <p>である。Theorem 1.1-1 より <InlineMath math="\displaystyle f^*(f^i) = \sum_k a_{ik}\, e^k" /> となる。表現行列の第 <InlineMath math="i" /> 列は <InlineMath math="f^*(f^i)" /> の成分 <InlineMath math="(a_{i1}, \ldots, a_{in})" /> を縦に並べたものなので、その <InlineMath math="(k, i)" /> 成分は <InlineMath math="a_{ik}" /> であり、表現行列は <InlineMath math="A^{\mathsf{T}}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                線形形式の成分を列ベクトルとして並べると、<InlineMath math="f^*" /> の作用は <InlineMath math="A^{\mathsf{T}}" /> を左から掛けることになります。Example 1.3-1 を行列で検算してみます。
            </p>

            <ContentBox type="example" title="Example 1.3-2 (転置行列による検算)">
                <p>Example 1.3-1 の <InlineMath math="f" /> の標準基底に関する表現行列は</p>
                <BlockMath math="A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \\ 5 & 6 \end{pmatrix}" />
                <p>である。<InlineMath math="\psi = 2e^1 + e^2 + 3e^3" /> の成分 <InlineMath math="(2, 1, 3)^{\mathsf{T}}" /> に <InlineMath math="A^{\mathsf{T}}" /> を掛けると</p>
                <BlockMath math="\begin{pmatrix} 1 & 3 & 5 \\ 2 & 4 & 6 \end{pmatrix}\begin{pmatrix} 2 \\ 1 \\ 3 \end{pmatrix} = \begin{pmatrix} 20 \\ 26 \end{pmatrix}" />
                <p>となり、<InlineMath math="f^*\psi = 20e^1 + 26e^2" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">零化空間と階数</h2>

            <p className="leading-relaxed">
                双対写像の核を記述するために、部分空間を「消す」線形形式の空間を導入します。
            </p>

            <ContentBox type="definition" title="Definition 1.3-2 (零化空間)">
                <p>部分空間 <InlineMath math="U \subset V" /> に対し、</p>
                <BlockMath math="U^0 = \{\varphi \in V^* \mid \varphi(u) = 0 \ (u \in U)\}" />
                <p>を <InlineMath math="U" /> の<b>零化空間（annihilator）</b>という。<InlineMath math="U^0" /> は <InlineMath math="V^*" /> の部分空間である。<InlineMath math="U^\perp" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (零化空間の計算)">
                <p><InlineMath math="U = \mathrm{span}\{(1, 1, 0)\} \subset \mathbb{R}^3" /> とする。<InlineMath math="\varphi = ae^1 + be^2 + ce^3" /> が <InlineMath math="U^0" /> に属する条件は <InlineMath math="\varphi(1, 1, 0) = a + b = 0" /> だけで、<InlineMath math="c" /> は自由である。よって</p>
                <BlockMath math="U^0 = \mathrm{span}\{e^1 - e^2,\ e^3\}" />
                <p>であり、<InlineMath math="\dim U + \dim U^0 = 1 + 2 = 3 = \dim \mathbb{R}^3" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.3-3 の次元の関係は一般に成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (零化空間の次元)">
                <p><InlineMath math="V" /> の部分空間 <InlineMath math="U" /> について、</p>
                <BlockMath math="\dim U + \dim U^0 = \dim V" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> の基底 <InlineMath math="e_1, \ldots, e_k" /> を <InlineMath math="V" /> の基底 <InlineMath math="e_1, \ldots, e_n" /> に延長し、双対基底を <InlineMath math="e^1, \ldots, e^n" /> とする。<InlineMath math="\displaystyle \varphi = \sum_i c_i e^i" />（<InlineMath math="c_i = \varphi(e_i)" />）が <InlineMath math="U^0" /> に属することは、<InlineMath math="U" /> の基底で <InlineMath math="0" /> になること、すなわち <InlineMath math="c_1 = \cdots = c_k = 0" /> と同値である。よって <InlineMath math="U^0 = \mathrm{span}\{e^{k+1}, \ldots, e^n\}" /> であり、<InlineMath math="\dim U^0 = n - k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                零化空間を使うと、双対写像の核と階数が <InlineMath math="f" /> の像で記述できます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (双対写像の核と階数)">
                <p>線形写像 <InlineMath math="f : V \to W" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \ker f^* &= (\mathrm{Im}\, f)^0, \\ \mathrm{rank}\, f^* &= \mathrm{rank}\, f \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\psi \in W^*" /> について、<InlineMath math="f^*\psi = 0" /> は「すべての <InlineMath math="v" /> で <InlineMath math="\psi(f(v)) = 0" />」、すなわち「<InlineMath math="\psi" /> が <InlineMath math="\mathrm{Im}\, f" /> 上で <InlineMath math="0" />」と同値である。よって <InlineMath math="\ker f^* = (\mathrm{Im}\, f)^0" /> である。</p>
                <p className="mt-2">次に、<InlineMath math="f^* : W^* \to V^*" /> に次元定理を使い、Proposition 1.3-2 を <InlineMath math="\mathrm{Im}\, f \subset W" /> に適用すると</p>
                <BlockMath math="\begin{aligned} \mathrm{rank}\, f^* &= \dim W^* - \dim \ker f^* \\ &= \dim W - \dim (\mathrm{Im}\, f)^0 \\ &= \dim \mathrm{Im}\, f = \mathrm{rank}\, f \end{aligned}" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 1.3-1 と組み合わせると、行列についての古典的な事実が座標を使わない議論から従います。
            </p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (行階数と列階数)">
                <p>任意の <InlineMath math="m \times n" /> 行列 <InlineMath math="A" /> について、</p>
                <BlockMath math="\mathrm{rank}\, A^{\mathsf{T}} = \mathrm{rank}\, A" />
                <p>が成り立つ。すなわち、一次独立な列の最大個数と一次独立な行の最大個数は等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> を標準基底に関する表現行列とする線形写像 <InlineMath math="f : K^n \to K^m" /> を考える。<InlineMath math="\mathrm{rank}\, A = \mathrm{rank}\, f" /> である。Theorem 1.3-1 より <InlineMath math="f^*" /> の表現行列は <InlineMath math="A^{\mathsf{T}}" /> なので <InlineMath math="\mathrm{rank}\, A^{\mathsf{T}} = \mathrm{rank}\, f^*" /> である。Theorem 1.3-2 より両者は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.3-1 の写像で、双対写像の核を実際に求めてみます。
            </p>

            <ContentBox type="example" title={<span>Example 1.3-4 (<InlineMath math="\ker f^*" /> の計算)</span>}>
                <p>Example 1.3-1 の <InlineMath math="f" /> について、<InlineMath math="\mathrm{Im}\, f" /> は <InlineMath math="A" /> の列 <InlineMath math="(1, 3, 5)" />、<InlineMath math="(2, 4, 6)" /> で張られる。これらは比例しないので <InlineMath math="\mathrm{rank}\, f = 2" /> である。<InlineMath math="\psi = ae^1 + be^2 + ce^3" /> が <InlineMath math="(\mathrm{Im}\, f)^0" /> に属する条件は</p>
                <BlockMath math="\begin{aligned} a + 3b + 5c &= 0, \\ 2a + 4b + 6c &= 0 \end{aligned}" />
                <p>で、これを解くと <InlineMath math="a = c" />、<InlineMath math="b = -2c" /> となる。よって <InlineMath math="\ker f^* = \mathrm{span}\{e^1 - 2e^2 + e^3\}" /> である。実際</p>
                <BlockMath math="A^{\mathsf{T}}\begin{pmatrix} 1 \\ -2 \\ 1 \end{pmatrix} = \begin{pmatrix} 1 - 6 + 5 \\ 2 - 8 + 6 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}" />
                <p>であり、<InlineMath math="\mathrm{rank}\, f^* = 3 - 1 = 2 = \mathrm{rank}\, f" /> も確認できる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                双対写像は、内積がある空間では見慣れた別の概念として現れます。
            </p>

            <ContentBox type="remark" title="随伴作用素との関係">
                <p>双対写像 <InlineMath math="f^*" /> は <InlineMath math="W^*" /> から <InlineMath math="V^*" /> への写像で、<InlineMath math="V" /> や <InlineMath math="W" /> の上の写像ではありません。内積空間では §2.4 で見るように <InlineMath math="V \cong V^*" /> が内積から定まるので、双対写像を <InlineMath math="W \to V" /> の写像として実現できます。これが随伴作用素（2-1 線形代数学II Chapter 10）であり、正規直交基底に関する表現行列は、実行列では転置、複素行列では共役転置になります。双対写像は内積がなくても定義できる点で、随伴作用素より基本的な概念です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「転置写像」について見てきました。最後に、要点をまとめておきます。次の第2章では「多重線形写像」を学びます。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双対写像（転置写像）<InlineMath math="f^* : W^* \to V^*" /> は <InlineMath math="f^*\psi = \psi \circ f" /> で定まり、<InlineMath math="(h \circ f)^* = f^* \circ h^*" /> を満たす。</li>
                    <li>双対基底に関する <InlineMath math="f^*" /> の表現行列は <InlineMath math="A^{\mathsf{T}}" /> である。</li>
                    <li>零化空間 <InlineMath math="U^0" /> は <InlineMath math="\dim U + \dim U^0 = \dim V" /> を満たす。</li>
                    <li><InlineMath math="\ker f^* = (\mathrm{Im}\, f)^0" />、<InlineMath math="\mathrm{rank}\, f^* = \mathrm{rank}\, f" /> であり、行階数と列階数は等しい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
