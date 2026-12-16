import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MultilinearMaps() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                内積、行列の積、行列式、クロス積は、いずれも「2 つ以上のベクトルを入力とし、各入力について線形」という共通の性質をもっています。この章ではこうした写像を多重線形写像として統一的に扱い、§2.2 以降でそれらを線形写像に置き換える装置であるテンソル積を導入します。この節ではまず定義を確認し、多重線形写像が基底での値で決まることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双線形写像</h2>

            <p className="leading-relaxed">
                2 変数の写像で、一方の変数を固定すると他方について線形になるものを考えます。これは <InlineMath math="V \times W" /> 上の線形写像とは別の概念です。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (双線形写像)">
                <p><InlineMath math="V, W, U" /> をベクトル空間とする。写像 <InlineMath math="f : V \times W \to U" /> が、任意の <InlineMath math="v, v' \in V" />、<InlineMath math="w, w' \in W" />、<InlineMath math="a \in K" /> について</p>
                <BlockMath math="\begin{aligned} f(v + v', w) &= f(v, w) + f(v', w), \\ f(av, w) &= a f(v, w), \\ f(v, w + w') &= f(v, w) + f(v, w'), \\ f(v, aw) &= a f(v, w) \end{aligned}" />
                <p>を満たすとき、<InlineMath math="f" /> を<b>双線形写像（bilinear map）</b>という。<InlineMath math="U = K" /> のときは<b>双線形形式（bilinear form）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (双線形写像の例)">
                <p>(1) <InlineMath math="\mathbb{R}^n" /> の標準内積 <InlineMath math="\displaystyle \langle x, y \rangle = \sum_i x_i y_i" /> は双線形形式である。</p>
                <p className="mt-2">(2) 行列の積 <InlineMath math="M_{l \times m}(K) \times M_{m \times n}(K) \to M_{l \times n}(K)" />、<InlineMath math="(A, B) \mapsto AB" /> は双線形写像である。分配法則 <InlineMath math="(A + A')B = AB + A'B" /> などがその内容である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{R}^3" /> のクロス積</p>
                <BlockMath math="u \times v = (u_2 v_3 - u_3 v_2,\ u_3 v_1 - u_1 v_3,\ u_1 v_2 - u_2 v_1)" />
                <p>は双線形写像 <InlineMath math="\mathbb{R}^3 \times \mathbb{R}^3 \to \mathbb{R}^3" /> である。第 1 成分 <InlineMath math="u_2 v_3 - u_3 v_2" /> は <InlineMath math="v" /> を固定すると <InlineMath math="u" /> の一次式なので</p>
                <BlockMath math="\begin{aligned} &(u + u')_2 v_3 - (u + u')_3 v_2 \\ &\quad = (u_2 v_3 - u_3 v_2) + (u'_2 v_3 - u'_3 v_2) \end{aligned}" />
                <p>となり、他の成分ともう一方の変数についても同様である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (双線形でない例と線形でない例)">
                <p>(1) <InlineMath math="f : V \times V \to V" />、<InlineMath math="f(v, w) = v + w" /> は <InlineMath math="V \times V" /> 上の線形写像だが双線形ではない。実際 <InlineMath math="w \neq 0" /> なら <InlineMath math="f(2v, w) = 2v + w" /> と <InlineMath math="2f(v, w) = 2v + 2w" /> は異なる。</p>
                <p className="mt-2">(2) <InlineMath math="f : \mathbb{R} \times \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x, y) = xy" /> は双線形だが、<InlineMath math="\mathbb{R}^2" /> 上の線形写像ではない。<InlineMath math="f(2 \cdot (1, 1)) = f(2, 2) = 4" /> だが <InlineMath math="2f(1, 1) = 2" /> である。双線形写像は 2 つの変数を同時に <InlineMath math="2" /> 倍すると値が <InlineMath math="4" /> 倍になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                数ベクトル空間上の双線形形式は、行列で表せます。これは2-1 線形代数学II Chapter 12 の二次形式の行列表示を一般化したものです。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (双線形形式の行列表示)">
                <p><InlineMath math="B" /> を <InlineMath math="K^m \times K^n" /> 上の双線形形式とし、<InlineMath math="e_i" />、<InlineMath math="f_j" /> を標準基底、<InlineMath math="a_{ij} = B(e_i, f_j)" />、<InlineMath math="A = (a_{ij})" /> とする。このとき</p>
                <BlockMath math="B(x, y) = x^{\mathsf{T}} A y \qquad (x \in K^m,\ y \in K^n)" />
                <p>であり、このような <InlineMath math="A" /> は一意である。また、基底を変換行列 <InlineMath math="P" />（<InlineMath math="K^m" />）、<InlineMath math="R" />（<InlineMath math="K^n" />）で取り替えると、新しい基底での行列は <InlineMath math="P^{\mathsf{T}} A R" /> になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle x = \sum_i x_i e_i" />、<InlineMath math="\displaystyle y = \sum_j y_j f_j" /> と書くと、双線形性より</p>
                <BlockMath math="\begin{aligned} B(x, y) &= \sum_{i, j} x_i y_j B(e_i, f_j) \\ &= \sum_{i, j} x_i a_{ij} y_j = x^{\mathsf{T}} A y \end{aligned}" />
                <p>である。逆に <InlineMath math="B(x, y) = x^{\mathsf{T}} A' y" /> なら <InlineMath math="B(e_i, f_j) = a'_{ij}" /> なので <InlineMath math="A' = A" /> である。新しい基底 <InlineMath math="\displaystyle e'_k = \sum_i P_{ik} e_i" />、<InlineMath math="\displaystyle f'_l = \sum_j R_{jl} f_j" /> については</p>
                <BlockMath math="\begin{aligned} B(e'_k, f'_l) &= \sum_{i, j} P_{ik} a_{ij} R_{jl} \\ &= (P^{\mathsf{T}} A R)_{kl} \end{aligned}" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な双線形形式で、行列表示と直接の計算が一致することを確かめます。
            </p>

            <ContentBox type="example" title="Example 2.1-3 (行列表示の計算)">
                <p><InlineMath math="K^2 \times K^2" /> 上の双線形形式 <InlineMath math="B(x, y) = x_1 y_1 + 2x_1 y_2 - x_2 y_2" /> の行列は、<InlineMath math="B(e_1, e_1) = 1" />、<InlineMath math="B(e_1, e_2) = 2" />、<InlineMath math="B(e_2, e_1) = 0" />、<InlineMath math="B(e_2, e_2) = -1" /> より</p>
                <BlockMath math="A = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}" />
                <p>である。<InlineMath math="x = (1, 1)" />、<InlineMath math="y = (2, 1)" /> で、定義式からは <InlineMath math="B(x, y) = 2 + 2 - 1 = 3" />、行列からは</p>
                <BlockMath math="(1, 1)\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} 2 \\ 1 \end{pmatrix} = (1, 1)\begin{pmatrix} 4 \\ -1 \end{pmatrix} = 3" />
                <p>となり、一致する。<InlineMath math="A" /> は対称行列でないので、<InlineMath math="B(y, x) = 2 + 1 - 1 = 2 \neq B(x, y)" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="n" /> 重線形写像と成分表示</h2>

            <p className="leading-relaxed">
                変数が 3 つ以上の場合も同様に定義します。行列式のように、変数の個数が空間の次元とともに増える写像も、この枠組みに入ります。
            </p>

            <ContentBox type="definition" title={<span>Definition 2.1-2 (<InlineMath math="n" /> 重線形写像)</span>}>
                <p>ベクトル空間 <InlineMath math="V_1, \ldots, V_n, U" /> について、写像 <InlineMath math="f : V_1 \times \cdots \times V_n \to U" /> が各変数について線形であるとき、すなわち各 <InlineMath math="i" /> と <InlineMath math="v_j \in V_j" />（<InlineMath math="j \neq i" />）を固定するごとに</p>
                <BlockMath math="V_i \to U, \qquad x \mapsto f(v_1, \ldots, v_{i-1}, x, v_{i+1}, \ldots, v_n)" />
                <p>が線形であるとき、<InlineMath math="f" /> を<b><InlineMath math="n" /> 重線形写像（<InlineMath math="n" />-linear map）</b>または<b>多重線形写像（multilinear map）</b>という。その全体を <InlineMath math="L(V_1, \ldots, V_n; U)" /> と書く。値ごとの和とスカラー倍で、これはベクトル空間になる。<InlineMath math="U = K" /> のときは<b><InlineMath math="n" /> 重線形形式</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.1-4 (<InlineMath math="n" /> 重線形写像の例)</span>}>
                <p>(1) <InlineMath math="n" /> 次正方行列を列ベクトル <InlineMath math="a_1, \ldots, a_n \in K^n" /> の組とみると、行列式 <InlineMath math="(a_1, \ldots, a_n) \mapsto \det(a_1, \ldots, a_n)" /> は <InlineMath math="n" /> 重線形形式である（1-1 線形代数学I の Theorem 4.5-2）。</p>
                <p className="mt-2">(2) スカラー三重積 <InlineMath math="(u, v, w) \mapsto u \cdot (v \times w)" /> は <InlineMath math="\mathbb{R}^3" /> 上の <InlineMath math="3" /> 重線形形式である。<InlineMath math="u" /> については内積の線形性、<InlineMath math="v, w" /> についてはクロス積の双線形性（Example 2.1-1）と内積の線形性から従う。たとえば <InlineMath math="e_1 \cdot (e_2 \times e_3) = e_1 \cdot e_1 = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                線形写像が基底での値で決まり、しかもその値を自由に指定できたのと同じように、多重線形写像は「基底の組」での値で決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (基底での値による決定)">
                <p>各 <InlineMath math="V_i" /> の基底 <InlineMath math="e^{(i)}_1, \ldots, e^{(i)}_{d_i}" /> を固定する（<InlineMath math="d_i = \dim V_i" />）。添字の組 <InlineMath math="(j_1, \ldots, j_n)" /> ごとに <InlineMath math="u_{j_1 \cdots j_n} \in U" /> を任意に与えると、</p>
                <BlockMath math="f(e^{(1)}_{j_1}, \ldots, e^{(n)}_{j_n}) = u_{j_1 \cdots j_n}" />
                <p>を満たす <InlineMath math="f \in L(V_1, \ldots, V_n; U)" /> がただ一つ存在する。特に</p>
                <BlockMath math="\dim L(V_1, \ldots, V_n; U) = d_1 \cdots d_n \cdot \dim U" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性：<InlineMath math="\displaystyle v_i = \sum_{j} c^{(i)}_{j} e^{(i)}_{j}" /> と書くと、各変数について順に線形性を使って</p>
                <BlockMath math="\begin{aligned} &f(v_1, \ldots, v_n) \\ &\quad = \sum_{j_1, \ldots, j_n} c^{(1)}_{j_1} \cdots c^{(n)}_{j_n}\, f(e^{(1)}_{j_1}, \ldots, e^{(n)}_{j_n}) \end{aligned}" />
                <p>となる。右辺は基底の組での値だけで決まるので、<InlineMath math="f" /> は一意である。</p>
                <p className="mt-2">存在：上の右辺で <InlineMath math="f(e^{(1)}_{j_1}, \ldots)" /> を <InlineMath math="u_{j_1 \cdots j_n}" /> に置き換えた式で <InlineMath math="f" /> を定める。係数 <InlineMath math="c^{(i)}_j" /> は <InlineMath math="v_i" /> について線形に決まり、右辺は各 <InlineMath math="i" /> について <InlineMath math="c^{(i)}_{j}" /> の一次式なので、<InlineMath math="f" /> は各変数について線形である。基底の組を代入すると <InlineMath math="c^{(i)}_j" /> は <InlineMath math="0" /> か <InlineMath math="1" /> になり、値は <InlineMath math="u_{j_1 \cdots j_n}" /> である。</p>
                <p className="mt-2">次元：<InlineMath math="U" /> の基底 <InlineMath math="g_1, \ldots, g_m" /> をとり、組 <InlineMath math="(j_1, \ldots, j_n)" /> で <InlineMath math="g_k" />、他の組で <InlineMath math="0" /> をとる多重線形写像を <InlineMath math="f_{j_1 \cdots j_n}^k" /> とする。前半より、任意の <InlineMath math="f" /> はこれらの一次結合としてただ一通りに書けるので、これらは基底であり、その個数は <InlineMath math="d_1 \cdots d_n \cdot m" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 2.1-1 を使うと、行列式のような多重線形写像を、基底での少数の値から復元できます。
            </p>

            <ContentBox type="example" title="Example 2.1-5 (2 次の行列式の復元)">
                <p><InlineMath math="K^2" /> 上の双線形形式 <InlineMath math="D" /> で</p>
                <BlockMath math="\begin{aligned} D(e_1, e_1) &= D(e_2, e_2) = 0, \\ D(e_1, e_2) &= 1, \quad D(e_2, e_1) = -1 \end{aligned}" />
                <p>を満たすものは、Theorem 2.1-1 によりただ一つある。<InlineMath math="v = (v_1, v_2)" />、<InlineMath math="w = (w_1, w_2)" /> について展開すると</p>
                <BlockMath math="\begin{aligned} D(v, w) &= \sum_{i, j} v_i w_j D(e_i, e_j) \\ &= v_1 w_2 - v_2 w_1 \end{aligned}" />
                <p>となり、これは <InlineMath math="v, w" /> を列とする <InlineMath math="2" /> 次正方行列の行列式である。<InlineMath math="v = (1, 2)" />、<InlineMath math="w = (3, 4)" /> では <InlineMath math="D(v, w) = 4 - 6 = -2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 2.1-1 の次元の式は、次節以降の動機になる重要な観察を含んでいます。
            </p>

            <ContentBox type="remark" title="双線形写像と線形写像の違い">
                <p><InlineMath math="\dim V = m" />、<InlineMath math="\dim W = n" /> とします。直積 <InlineMath math="V \times W" /> は次元 <InlineMath math="m + n" /> のベクトル空間で、その上の線形形式は <InlineMath math="m + n" /> 個の値で決まります。一方、双線形形式を決めるには <InlineMath math="mn" /> 個の値 <InlineMath math="B(e_i, f_j)" /> が必要です（Theorem 2.1-1）。つまり双線形形式は <InlineMath math="V \times W" /> 上の線形形式ではなく、「次元 <InlineMath math="mn" /> の別の空間」上の線形形式とみなすのが自然です。この空間がテンソル積 <InlineMath math="V \otimes W" /> であり、§2.2 で普遍性によって定義します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「多重線形写像の定義」を学びました。大切な点を次に整理します。続く §2.2 では「テンソル積の普遍性」に進みます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双線形写像・<InlineMath math="n" /> 重線形写像は、各変数について線形な写像である。<InlineMath math="V \times W" /> 上の線形写像とは異なる。</li>
                    <li><InlineMath math="K^m \times K^n" /> 上の双線形形式は <InlineMath math="B(x, y) = x^{\mathsf{T}} A y" />（<InlineMath math="a_{ij} = B(e_i, f_j)" />）と表され、基底変換で <InlineMath math="P^{\mathsf{T}} A R" /> に変わる。</li>
                    <li>多重線形写像は基底の組での値で一意に決まり、その値は自由に指定できる。</li>
                    <li><InlineMath math="\dim L(V_1, \ldots, V_n; U) = \dim V_1 \cdots \dim V_n \cdot \dim U" />。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
