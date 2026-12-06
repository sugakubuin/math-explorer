import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function UniversalPropertyOfTensorProduct() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §2.1 の最後で見たように、<InlineMath math="V \times W" /> 上の双線形写像は、次元 <InlineMath math="\dim V \cdot \dim W" /> の空間上の線形写像とみなすのが自然です。その空間がテンソル積 <InlineMath math="V \otimes W" /> です。この節では、テンソル積を「どう作るか」ではなく「双線形写像をどう線形写像に置き換えるか」という性質（普遍性）で定義し、その性質だけから一意性などの基本的な帰結を導きます。具体的な構成は §2.3 で与えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍性によるテンソル積の定義</h2>

            <p className="leading-relaxed">
                双線形写像 <InlineMath math="f : V \times W \to U" /> を、ある決まった双線形写像 <InlineMath math="\otimes : V \times W \to T" /> と線形写像 <InlineMath math="\tilde{f} : T \to U" /> の合成に分解したい、というのが基本的な発想です。<InlineMath math="\otimes" /> は <InlineMath math="f" /> によらない「普遍的な」双線形写像であり、<InlineMath math="f" /> ごとの違いはすべて線形写像 <InlineMath math="\tilde{f}" /> に押し込まれます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (テンソル積)">
                <p>ベクトル空間 <InlineMath math="V, W" /> に対し、ベクトル空間 <InlineMath math="T" /> と双線形写像 <InlineMath math="\otimes : V \times W \to T" /> の組 <InlineMath math="(T, \otimes)" /> が次の性質（<b>普遍性（universal property）</b>）をもつとき、これを <InlineMath math="V" /> と <InlineMath math="W" /> の<b>テンソル積（tensor product）</b>という：任意のベクトル空間 <InlineMath math="U" /> と双線形写像 <InlineMath math="f : V \times W \to U" /> に対し、</p>
                <BlockMath math="f = \tilde{f} \circ \otimes" />
                <p>を満たす線形写像 <InlineMath math="\tilde{f} : T \to U" /> がただ一つ存在する。<InlineMath math="T" /> を <InlineMath math="V \otimes W" />、<InlineMath math="\otimes(v, w)" /> を <InlineMath math="v \otimes w" /> と書き、<InlineMath math="v \otimes w" /> の形の元を<b>純粋テンソル（pure tensor）</b>または<b>分解可能テンソル（decomposable tensor）</b>という。<InlineMath math="V \otimes W" /> の元を一般に<b>テンソル（tensor）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (行列空間での確認)">
                <p>写像 <InlineMath math="K^2 \times K^2 \to M_2(K)" />、<InlineMath math="(x, y) \mapsto xy^{\mathsf{T}}" /> を考える。</p>
                <BlockMath math="xy^{\mathsf{T}} = \begin{pmatrix} x_1 y_1 & x_1 y_2 \\ x_2 y_1 & x_2 y_2 \end{pmatrix}" />
                <p>の各成分は <InlineMath math="x" /> についても <InlineMath math="y" /> についても一次式なので、これは双線形である。双線形形式 <InlineMath math="f(x, y) = x_1 y_2 - x_2 y_1" /> に対し、線形写像 <InlineMath math="\tilde{f} : M_2(K) \to K" /> を <InlineMath math="\tilde{f}(A) = a_{12} - a_{21}" /> と定めると</p>
                <BlockMath math="\tilde{f}(xy^{\mathsf{T}}) = x_1 y_2 - x_2 y_1 = f(x, y)" />
                <p>となる。双線形な <InlineMath math="f" /> が、<InlineMath math="xy^{\mathsf{T}}" /> を経由して <InlineMath math="4" /> 次元空間 <InlineMath math="M_2(K)" /> 上の線形写像として表された。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.2-1 の観察は、任意の双線形写像について成り立ちます。つまり数ベクトル空間については、テンソル積は行列の空間として具体的に実現できます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (数ベクトル空間のテンソル積)">
                <p><InlineMath math="M_{m \times n}(K)" /> と双線形写像 <InlineMath math="(x, y) \mapsto xy^{\mathsf{T}}" /> の組は、<InlineMath math="K^m" /> と <InlineMath math="K^n" /> のテンソル積である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K^m" />、<InlineMath math="K^n" /> の標準基底を <InlineMath math="e_i" />、<InlineMath math="f_j" /> とすると、行列単位 <InlineMath math="E_{ij} = e_i f_j^{\mathsf{T}}" /> は <InlineMath math="M_{m \times n}(K)" /> の基底である。双線形写像 <InlineMath math="f : K^m \times K^n \to U" /> が与えられたとき、線形写像 <InlineMath math="\tilde{f}" /> を基底の行き先 <InlineMath math="\tilde{f}(E_{ij}) = f(e_i, f_j)" /> で定める。<InlineMath math="\displaystyle xy^{\mathsf{T}} = \sum_{i, j} x_i y_j E_{ij}" /> なので</p>
                <BlockMath math="\begin{aligned} \tilde{f}(xy^{\mathsf{T}}) &= \sum_{i, j} x_i y_j f(e_i, f_j) \\ &= f(x, y) \end{aligned}" />
                <p>である（最後の等号は双線形性による展開）。一意性：<InlineMath math="\tilde{f}" /> が条件を満たすなら <InlineMath math="\tilde{f}(E_{ij}) = \tilde{f}(e_i f_j^{\mathsf{T}}) = f(e_i, f_j)" /> でなければならず、基底での値が決まるので <InlineMath math="\tilde{f}" /> は一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                普遍性で定義した対象は、存在すれば本質的に一つしかありません。これが「テンソル積」と定冠詞をつけて呼べる理由です。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (テンソル積の一意性)">
                <p><InlineMath math="(T, \otimes)" /> と <InlineMath math="(T', \otimes')" /> がともに <InlineMath math="V" /> と <InlineMath math="W" /> のテンソル積ならば、</p>
                <BlockMath math="\otimes' = \Phi \circ \otimes" />
                <p>を満たす線形同型 <InlineMath math="\Phi : T \to T'" /> がただ一つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(T, \otimes)" /> の普遍性を双線形写像 <InlineMath math="\otimes' : V \times W \to T'" /> に適用すると、<InlineMath math="\otimes' = \Phi \circ \otimes" /> を満たす線形写像 <InlineMath math="\Phi : T \to T'" /> がただ一つ存在する。同様に <InlineMath math="(T', \otimes')" /> の普遍性から、<InlineMath math="\otimes = \Psi \circ \otimes'" /> を満たす線形写像 <InlineMath math="\Psi : T' \to T" /> が得られる。このとき</p>
                <BlockMath math="(\Psi \circ \Phi) \circ \otimes = \Psi \circ \otimes' = \otimes" />
                <p>である。一方 <InlineMath math="\mathrm{id}_T \circ \otimes = \otimes" /> でもある。<InlineMath math="(T, \otimes)" /> の普遍性を双線形写像 <InlineMath math="\otimes : V \times W \to T" /> 自身に適用すると、<InlineMath math="\otimes" /> を <InlineMath math="\otimes" /> に分解する線形写像は一つしかないので、<InlineMath math="\Psi \circ \Phi = \mathrm{id}_T" /> である。同様に <InlineMath math="\Phi \circ \Psi = \mathrm{id}_{T'}" /> なので、<InlineMath math="\Phi" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この一意性があるので、テンソル積の具体的な作り方は一つに決めておく必要がありません。数ベクトル空間なら行列の空間（Proposition 2.2-1）、一般のベクトル空間なら §2.3 の構成と、都合のよいものを使えます。
            </p>

            <ContentBox type="remark" title="普遍性で定義する理由">
                <p>テンソル積を最初から「行列の空間」や「基底 <InlineMath math="e_i \otimes f_j" /> をもつ空間」として定義することもできますが、そうすると定義が基底の選び方に依存しているように見え、基底を変えても同じものになることを別に確かめなければなりません。普遍性による定義は「他の空間への線形写像がどう作れるか」だけで対象を特徴づけるので、基底や構成の仕方に左右されません。このように、対象を写像のふるまいで特徴づける考え方は、圏論（3-16）で普遍性として一般化されます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍性の帰結</h2>

            <p className="leading-relaxed">
                普遍性だけから、テンソル積の元と、そこから出る線形写像についての基本的な事実が導けます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (純粋テンソルによる生成と写像の対応)">
                <p><InlineMath math="(V \otimes W, \otimes)" /> をテンソル積とする。</p>
                <p className="mt-2">(1) <InlineMath math="V \otimes W" /> は純粋テンソル <InlineMath math="v \otimes w" /> 全体で張られる。</p>
                <p className="mt-2">(2) <InlineMath math="F \mapsto F \circ \otimes" /> は線形同型</p>
                <BlockMath math="\mathrm{Hom}(V \otimes W, U) \cong L(V, W; U)" />
                <p>を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 純粋テンソル全体の張る部分空間を <InlineMath math="T'" />、包含写像を <InlineMath math="i : T' \to V \otimes W" /> とする。<InlineMath math="\otimes" /> は <InlineMath math="T'" /> への双線形写像ともみなせるので、普遍性から <InlineMath math="g \circ \otimes = \otimes" /> を満たす線形写像 <InlineMath math="g : V \otimes W \to T'" /> がある。すると <InlineMath math="(i \circ g) \circ \otimes = \otimes = \mathrm{id} \circ \otimes" /> なので、普遍性の一意性から <InlineMath math="i \circ g = \mathrm{id}_{V \otimes W}" /> である。したがって <InlineMath math="i" /> は全射で、<InlineMath math="T' = V \otimes W" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="F" /> が線形で <InlineMath math="\otimes" /> が双線形なので、<InlineMath math="F \circ \otimes" /> は双線形であり、対応 <InlineMath math="F \mapsto F \circ \otimes" /> は線形である。普遍性の「存在」はこの対応が全射であること、「一意性」は単射であることにほかならない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (1) は、テンソル積の元が純粋テンソルの「和」で書けることを述べていますが、元がすべて純粋テンソルだとは言っていません。行列の空間で見るとその違いがはっきりします。
            </p>

            <ContentBox type="example" title="Example 2.2-2 (純粋でない元)">
                <p>Proposition 2.2-1 により <InlineMath math="K^2 \otimes K^2 = M_2(K)" />、<InlineMath math="x \otimes y = xy^{\mathsf{T}}" /> とみなす。純粋テンソル <InlineMath math="xy^{\mathsf{T}}" /> は、どの列も <InlineMath math="x" /> の定数倍なので階数 <InlineMath math="1" /> 以下の行列である。行列</p>
                <BlockMath math="A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}" />
                <p>は <InlineMath math="\det A = 4 - 6 = -2 \neq 0" /> なので階数 <InlineMath math="2" /> であり、純粋テンソルではない。しかし行ごとに分けると</p>
                <BlockMath math="\begin{aligned} A &= e_1 (1, 2) + e_2 (3, 4) \\ &= e_1 \otimes (1, 2) + e_2 \otimes (3, 4) \end{aligned}" />
                <p>と、<InlineMath math="2" /> つの純粋テンソルの和に書ける。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多重テンソル積</h2>

            <p className="leading-relaxed">
                3 つ以上の空間についても、多重線形写像を線形写像に置き換える空間を同じように定義します。
            </p>

            <ContentBox type="definition" title="Definition 2.2-2 (多重テンソル積)">
                <p>ベクトル空間 <InlineMath math="V_1, \ldots, V_n" /> に対し、ベクトル空間 <InlineMath math="T" /> と <InlineMath math="n" /> 重線形写像 <InlineMath math="\otimes : V_1 \times \cdots \times V_n \to T" /> の組で、任意の <InlineMath math="n" /> 重線形写像 <InlineMath math="f : V_1 \times \cdots \times V_n \to U" /> に対し</p>
                <BlockMath math="f = \tilde{f} \circ \otimes" />
                <p>を満たす線形写像 <InlineMath math="\tilde{f} : T \to U" /> がただ一つ存在するものを、<InlineMath math="V_1, \ldots, V_n" /> の<b>テンソル積</b>といい、<InlineMath math="V_1 \otimes \cdots \otimes V_n" /> と書く。<InlineMath math="\otimes(v_1, \ldots, v_n)" /> を <InlineMath math="v_1 \otimes \cdots \otimes v_n" /> と書く。Theorem 2.2-1 と同じ議論により、テンソル積は同型を除いて一意である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (3 階の配列)">
                <p><InlineMath math="l \times m \times n" /> 個の数を並べた配列 <InlineMath math="(a_{ijk})" /> の空間 <InlineMath math="K^{l \times m \times n}" /> と、<InlineMath math="3" /> 重線形写像</p>
                <BlockMath math="(x, y, z) \mapsto (x_i y_j z_k)_{i, j, k}" />
                <p>の組は、<InlineMath math="K^l \otimes K^m \otimes K^n" /> である。Proposition 2.2-1 と同様に、配列の基底（<InlineMath math="(i, j, k)" /> 成分だけが <InlineMath math="1" /> のもの）が <InlineMath math="e_i \otimes f_j \otimes g_k" /> になるからである。<InlineMath math="l = m = n = 2" /> のとき次元は <InlineMath math="2 \cdot 2 \cdot 2 = 8" /> で、たとえば <InlineMath math="(1, 1) \otimes (1, 0) \otimes (0, 2)" /> は <InlineMath math="a_{112} = a_{212} = 2" />、他の成分が <InlineMath math="0" /> の配列である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では、テンソル積を普遍性によって特徴づけ、一意性を示しました。存在、つまり実際にこの性質をもつ空間を作ることは、次の §2.3 で行います。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>テンソル積 <InlineMath math="(V \otimes W, \otimes)" /> は、任意の双線形写像 <InlineMath math="f" /> を <InlineMath math="f = \tilde{f} \circ \otimes" /> と一意に線形写像 <InlineMath math="\tilde{f}" /> へ置き換えられる組として定義される。</li>
                    <li>数ベクトル空間では <InlineMath math="K^m \otimes K^n = M_{m \times n}(K)" />、<InlineMath math="x \otimes y = xy^{\mathsf{T}}" /> と実現できる。</li>
                    <li>テンソル積は一意的な同型を除いて一意である。</li>
                    <li><InlineMath math="V \otimes W" /> は純粋テンソルで張られるが、すべての元が純粋テンソルとは限らない。</li>
                    <li><InlineMath math="\mathrm{Hom}(V \otimes W, U) \cong L(V, W; U)" />。多重テンソル積も同様に定義する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
