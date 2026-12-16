import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionLinearMapsAsTensors() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                行列は数を長方形に並べたものですが、テンソルの言葉では「線形形式とベクトルのテンソル積の和」として捉え直せます。この見方では、行列の積は縮約に、恒等写像は基底によらない特別なテンソルに、階数はテンソルを書くのに必要な項数になります。この節では、線形写像の空間とテンソル積の自然な同型を示し、Chapter 6 の残りで扱うトレースと縮約の準備をします。以下、<InlineMath math="V, W" /> は有限次元とし、<InlineMath math="V" /> の基底を <InlineMath math="e_1, \ldots, e_n" />、<InlineMath math="W" /> の基底を <InlineMath math="f_1, \ldots, f_m" /> とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自然な同型 <InlineMath math="\mathrm{Hom}(V, W) \cong V^* \otimes W" /></h2>

            <p className="leading-relaxed">
                線形形式 <InlineMath math="\varphi \in V^*" /> とベクトル <InlineMath math="w \in W" /> の組からは、「<InlineMath math="v" /> を測って、その値だけ <InlineMath math="w" /> を伸ばす」線形写像 <InlineMath math="v \mapsto \varphi(v) w" /> が作れます。これを線形に広げると、すべての線形写像が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (線形写像とテンソル積)">
                <p>すべての <InlineMath math="\varphi \in V^*" />、<InlineMath math="w \in W" />、<InlineMath math="v \in V" /> について</p>
                <BlockMath math="\Phi(\varphi \otimes w)(v) = \varphi(v)\, w" />
                <p>を満たす線形写像 <InlineMath math="\Phi : V^* \otimes W \to \mathrm{Hom}(V, W)" /> がただ一つ存在し、線形同型である。<InlineMath math="\Phi" /> の定義には基底を用いない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>写像 <InlineMath math="(\varphi, w) \mapsto [v \mapsto \varphi(v) w]" /> は <InlineMath math="V^* \times W" /> から <InlineMath math="\mathrm{Hom}(V, W)" /> への双線形写像なので、テンソル積の普遍性（Definition 2.2-1）により <InlineMath math="\Phi" /> がただ一つ定まる。</p>
                <p className="mt-2">Theorem 2.3-2 より <InlineMath math="e^j \otimes f_i" />（<InlineMath math="1 \leq j \leq n" />、<InlineMath math="1 \leq i \leq m" />）は <InlineMath math="V^* \otimes W" /> の基底である。その像 <InlineMath math="\Phi(e^j \otimes f_i)" /> は <InlineMath math="e_k \mapsto \delta^j_k f_i" /> を満たす写像で、表現行列は <InlineMath math="(i, j)" /> 成分だけが <InlineMath math="1" /> の行列単位 <InlineMath math="E_{ij}" /> である。行列単位全体は <InlineMath math="\mathrm{Hom}(V, W)" /> の基底をなす（表現行列による同型 <InlineMath math="\mathrm{Hom}(V, W) \cong M_{m, n}(K)" />）。<InlineMath math="\Phi" /> は基底を基底に移すので同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明からわかるように、表現行列 <InlineMath math="A = (a_{ij})" /> をもつ写像は <InlineMath math="\displaystyle \sum_{i, j} a_{ij}\, e^j \otimes f_i" /> に対応します。具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-1 (行列のテンソル表示)">
                <p>Example 1.3-1 の <InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}^3" />、<InlineMath math="f(x, y) = (x + 2y, 3x + 4y, 5x + 6y)" /> は、<InlineMath math="\mathbb{R}^3" /> の標準基底を <InlineMath math="f_1, f_2, f_3" /> として</p>
                <BlockMath math="\begin{aligned} f &\leftrightarrow e^1 \otimes f_1 + 2e^2 \otimes f_1 + 3e^1 \otimes f_2 \\ &\qquad + 4e^2 \otimes f_2 + 5e^1 \otimes f_3 + 6e^2 \otimes f_3 \end{aligned}" />
                <p>に対応する。各項は、例えば <InlineMath math="e^1 \otimes f_1" /> が <InlineMath math="v \mapsto v^1 f_1" />（<InlineMath math="v" /> の第 <InlineMath math="1" /> 成分を <InlineMath math="f_1" /> 方向に置く写像）を表す。<InlineMath math="v = (x, y)" /> に作用させると、<InlineMath math="f_1" /> の係数は <InlineMath math="x + 2y" /> となり、<InlineMath math="f" /> の第 <InlineMath math="1" /> 成分と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                純粋テンソル <InlineMath math="\varphi \otimes w" /> に対応する写像の像は <InlineMath math="w" /> の張る直線に含まれるので、階数は <InlineMath math="1" /> 以下です。一般の写像の階数は、純粋テンソルが何個必要かで測れます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (階数とテンソルの階数)">
                <p><InlineMath math="T \in V^* \otimes W" /> を純粋テンソルの和</p>
                <BlockMath math="T = \sum_{k = 1}^{r} \varphi^k \otimes w_k" />
                <p>で書くときに必要な項数 <InlineMath math="r" /> の最小値は、<InlineMath math="\mathrm{rank}\, \Phi(T)" /> に等しい。特に、階数が <InlineMath math="1" /> 以下の写像は純粋テンソルに対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> が <InlineMath math="r" /> 項の和なら、<InlineMath math="\displaystyle \Phi(T)(v) = \sum_k \varphi^k(v) w_k" /> なので像は <InlineMath math="w_1, \ldots, w_r" /> の張る部分空間に含まれ、<InlineMath math="\mathrm{rank}\, \Phi(T) \leq r" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="f = \Phi(T)" /> の階数を <InlineMath math="r" /> とし、像の基底 <InlineMath math="w_1, \ldots, w_r" /> をとる。<InlineMath math="f(v)" /> のこの基底での第 <InlineMath math="k" /> 座標を <InlineMath math="\varphi^k(v)" /> とすると、<InlineMath math="\varphi^k" /> は <InlineMath math="f" /> と座標写像の合成なので線形で、<InlineMath math="\displaystyle f(v) = \sum_{k = 1}^{r} \varphi^k(v) w_k" /> である。<InlineMath math="\Phi" /> は単射なので <InlineMath math="\displaystyle T = \sum_{k = 1}^{r} \varphi^k \otimes w_k" /> となり、<InlineMath math="r" /> 項で書ける。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                階数 <InlineMath math="1" /> の行列は、列ベクトルと行ベクトルの積の形に分解されます。これが純粋テンソルの成分表示です。
            </p>

            <ContentBox type="example" title="Example 6.1-2 (階数 1 の行列)">
                <p>行列 <InlineMath math="\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}" /> の表す写像 <InlineMath math="\mathbb{R}^2 \to \mathbb{R}^2" /> は、<InlineMath math="(e^1 + 2e^2) \otimes (f_1 + 2f_2)" /> に対応する。実際、この純粋テンソルの表す写像は</p>
                <BlockMath math="\begin{aligned} v &\mapsto (v^1 + 2v^2)(f_1 + 2f_2) \\ &= (v^1 + 2v^2,\ 2v^1 + 4v^2) \end{aligned}" />
                <p>であり、行列の作用と一致する。行列で書くと <InlineMath math="\begin{pmatrix} 1 \\ 2 \end{pmatrix} \begin{pmatrix} 1 & 2 \end{pmatrix}" /> という分解にあたる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自己準同型と <InlineMath math="(1,1)" /> 型テンソル</h2>

            <p className="leading-relaxed">
                <InlineMath math="W = V" /> の場合、Theorem 6.1-1 は自己準同型を <InlineMath math="(1, 1)" /> 型テンソルとみなせることを意味します。
            </p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (自己準同型の空間)">
                <p>自然な線形同型</p>
                <BlockMath math="\mathrm{End}(V) \cong V^* \otimes V \cong V \otimes V^* = T^1_1(V)" />
                <p>がある。<InlineMath math="f \in \mathrm{End}(V)" /> に対応するテンソルの成分 <InlineMath math="f^i{}_j = e^i(f(e_j))" /> は、表現行列の <InlineMath math="(i, j)" /> 成分である。また恒等写像 <InlineMath math="\mathrm{id}_V" /> は</p>
                <BlockMath math="\sum_{i = 1}^{n} e_i \otimes e^i" />
                <p>に対応し、この元は基底の選び方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第一の同型は Theorem 6.1-1 で <InlineMath math="W = V" /> としたもの、第二の同型は交換 <InlineMath math="\varphi \otimes v \mapsto v \otimes \varphi" />（Proposition 2.3-3 (1)）である。Theorem 6.1-1 の証明より、表現行列 <InlineMath math="(a_{ij})" /> の <InlineMath math="f" /> は <InlineMath math="\displaystyle \sum_{i, j} a_{ij}\, e^j \otimes e_i" />、したがって <InlineMath math="\displaystyle \sum_{i, j} a_{ij}\, e_i \otimes e^j" /> に対応し、成分は <InlineMath math="f^i{}_j = a_{ij} = e^i(f(e_j))" /> である。</p>
                <p className="mt-2">恒等写像については、Theorem 1.1-1 より <InlineMath math="\displaystyle v = \sum_i e^i(v)\, e_i" /> なので <InlineMath math="\displaystyle \mathrm{id}_V = \Phi\Bigl(\sum_i e^i \otimes e_i\Bigr)" /> である。同型 <InlineMath math="\Phi" /> と交換の同型は基底を使わずに定まるので、<InlineMath math="\mathrm{id}_V" /> の像 <InlineMath math="\displaystyle \sum_i e_i \otimes e^i" /> も基底によらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                恒等写像のテンソルが基底によらないことを、別の基底で直接確かめてみます。
            </p>

            <ContentBox type="example" title="Example 6.1-3 (恒等写像のテンソル)">
                <p>Example 1.1-2 の基底 <InlineMath math="v_1 = (1, 1)" />、<InlineMath math="v_2 = (1, -1)" /> と双対基底 <InlineMath math="v^1 = \tfrac{1}{2}(e^1 + e^2)" />、<InlineMath math="v^2 = \tfrac{1}{2}(e^1 - e^2)" /> を使うと</p>
                <BlockMath math="\begin{aligned} &v_1 \otimes v^1 + v_2 \otimes v^2 \\ &\quad = \tfrac{1}{2}(e_1 + e_2) \otimes (e^1 + e^2) \\ &\qquad + \tfrac{1}{2}(e_1 - e_2) \otimes (e^1 - e^2) \\ &\quad = e_1 \otimes e^1 + e_2 \otimes e^2 \end{aligned}" />
                <p>となる。<InlineMath math="e_1 \otimes e^2" /> と <InlineMath math="e_2 \otimes e^1" /> の項は <InlineMath math="\tfrac{1}{2} - \tfrac{1}{2} = 0" /> で消え、<InlineMath math="e_1 \otimes e^1" /> と <InlineMath math="e_2 \otimes e^2" /> の係数は <InlineMath math="\tfrac{1}{2} + \tfrac{1}{2} = 1" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                テンソルの言葉では、写像の合成は「隣り合う <InlineMath math="V^*" /> の因子と <InlineMath math="V" /> の因子をペアリングする」操作になります。ここでは <InlineMath math="w \otimes \varphi \in W \otimes V^*" /> を写像 <InlineMath math="v \mapsto \varphi(v) w" /> と同一視します。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (合成と縮約)">
                <p><InlineMath math="v \otimes \psi \in V \otimes U^*" /> を <InlineMath math="U \to V" /> の写像、<InlineMath math="w \otimes \varphi \in W \otimes V^*" /> を <InlineMath math="V \to W" /> の写像とみなすと</p>
                <BlockMath math="(w \otimes \varphi) \circ (v \otimes \psi) = \varphi(v)\; w \otimes \psi" />
                <p>が成り立つ。<InlineMath math="\displaystyle A = \sum_{i, k} A^i{}_k\, e_i \otimes e^k" />、<InlineMath math="\displaystyle B = \sum_{k, j} B^k{}_j\, e_k \otimes e^j \in T^1_1(V)" /> については</p>
                <BlockMath math="(A \circ B)^i{}_j = \sum_k A^i{}_k B^k{}_j" />
                <p>であり、行列の積に一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \in U" /> に作用させると、左辺は <InlineMath math="(w \otimes \varphi)(\psi(u) v) = \psi(u) \varphi(v) w" />、右辺は <InlineMath math="\varphi(v) \psi(u) w" /> で一致する。成分の式は、合成が <InlineMath math="(A, B)" /> について双線形であることから基底テンソルで展開し、前半の式から</p>
                <BlockMath math="(e_i \otimes e^k) \circ (e_l \otimes e^j) = \delta^k_l\; e_i \otimes e^j" />
                <p>を用いて <InlineMath math="e_i \otimes e^j" /> の係数を集めると得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                行列単位の積で、合成の規則を確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-4 (合成の計算)">
                <p><InlineMath math="e_i \otimes e^j \in T^1_1(V)" /> は行列単位 <InlineMath math="E_{ij}" /> に対応する。Proposition 6.1-2 より</p>
                <BlockMath math="\begin{aligned} (e_1 \otimes e^2) \circ (e_2 \otimes e^1) &= e^2(e_2)\; e_1 \otimes e^1 = e_1 \otimes e^1, \\ (e_2 \otimes e^1) \circ (e_1 \otimes e^2) &= e^1(e_1)\; e_2 \otimes e^2 = e_2 \otimes e^2 \end{aligned}" />
                <p>であり、それぞれ <InlineMath math="E_{12} E_{21} = E_{11}" />、<InlineMath math="E_{21} E_{12} = E_{22}" /> に対応する。一方 <InlineMath math="(e_1 \otimes e^2) \circ (e_1 \otimes e^2) = e^2(e_1)\, e_1 \otimes e^2 = 0" /> であり、<InlineMath math="E_{12}^2 = 0" /> に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の記法は、量子力学で使われる記法と本質的に同じものです。
            </p>

            <ContentBox type="remark" title="ディラックの記法">
                <p>量子力学では、ベクトルを <InlineMath math="|w\rangle" />（ケット）、線形形式を <InlineMath math="\langle\varphi|" />（ブラ）と書き、<InlineMath math="\varphi(v)" /> を <InlineMath math="\langle\varphi|v\rangle" /> と書きます。テンソル <InlineMath math="w \otimes \varphi" /> に対応する写像は <InlineMath math="|w\rangle\langle\varphi|" /> と書かれ、Proposition 6.1-2 は</p>
                <BlockMath math="|w\rangle\langle\varphi|\,|v\rangle\langle\psi| = \langle\varphi|v\rangle\; |w\rangle\langle\psi|" />
                <p>という「括弧を閉じる」規則として表されます。正規直交基底 <InlineMath math="|i\rangle" /> について恒等写像を <InlineMath math="\displaystyle \sum_i |i\rangle\langle i| = \mathrm{id}" /> と書く「完全性関係」は、Corollary 6.1-1 の <InlineMath math="\displaystyle \sum_i e_i \otimes e^i" /> にあたります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「線形写像と(1,1)型テンソルの同一視」を学びました。大切な点を次に整理します。続く §6.2 では「トレースの不変性」に進みます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\Phi(\varphi \otimes w)(v) = \varphi(v) w" /> により、基底によらない同型 <InlineMath math="V^* \otimes W \cong \mathrm{Hom}(V, W)" /> が得られ、<InlineMath math="e^j \otimes f_i" /> は行列単位 <InlineMath math="E_{ij}" /> に対応する。</li>
                    <li>写像の階数は、テンソルを純粋テンソルの和で書くのに必要な最小の項数に等しい。</li>
                    <li><InlineMath math="\mathrm{End}(V) \cong T^1_1(V)" /> であり、成分は表現行列の成分、恒等写像は基底によらない元 <InlineMath math="\displaystyle \sum_i e_i \otimes e^i" /> に対応する。</li>
                    <li>写像の合成は隣り合う因子のペアリング（縮約）で、成分では行列の積になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
