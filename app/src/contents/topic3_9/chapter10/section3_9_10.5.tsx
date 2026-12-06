import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExactSequences() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                部分加群 <InlineMath math="A \subset B" /> と商加群 <InlineMath math="B/A" /> の関係は、準同型の列として記述すると見通しがよくなります。この節では完全系列を導入し、短完全系列が直和に分解する（分裂する）ための条件を調べます。<InlineMath math="R" /> は環とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全系列</h2>

            <p className="leading-relaxed">
                ある準同型の像が、次の準同型の核にちょうど一致するという条件を考えます。
            </p>

            <ContentBox type="definition" title="Definition 10.5-1 (完全系列と短完全系列)">
                <p><InlineMath math="R" />-加群と準同型の列</p>
                <BlockMath math="\cdots \to M_{i-1} \xrightarrow{f_i} M_i \xrightarrow{f_{i+1}} M_{i+1} \to \cdots" />
                <p>が</p>
                <BlockMath math="\mathrm{Im}\, f_i = \ker f_{i+1}" />
                <p>を満たすとき、<InlineMath math="M_i" /> で<b>完全</b>（exact）であるという。列のすべての（両端以外の）項で完全なとき、<b>完全系列</b>（exact sequence）という。5 項の完全系列</p>
                <BlockMath math="0 \to A \xrightarrow{f} B \xrightarrow{g} C \to 0" />
                <p>を<b>短完全系列</b>（short exact sequence）という。<InlineMath math="0" /> は零加群で、<InlineMath math="0 \to A" /> と <InlineMath math="C \to 0" /> は零写像である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 10.5-1 (<InlineMath math="0 \to \mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}/n\mathbb{Z} \to 0" />)</span>}>
                <p><InlineMath math="n \geq 1" /> とし、<InlineMath math="f(a) = na" />、<InlineMath math="g(b) = \bar{b}" /> とおく。</p>
                <BlockMath math="0 \to \mathbb{Z} \xrightarrow{\ \times n\ } \mathbb{Z} \xrightarrow{\ g\ } \mathbb{Z}/n\mathbb{Z} \to 0" />
                <p>の各項で完全性を確かめる。左の <InlineMath math="\mathbb{Z}" /> では、<InlineMath math="na = 0" /> なら <InlineMath math="a = 0" /> なので <InlineMath math="\ker f = 0" /> で、これは <InlineMath math="0 \to \mathbb{Z}" /> の像に等しい。中央では <InlineMath math="\mathrm{Im}\, f = n\mathbb{Z} = \ker g" /> である。右では <InlineMath math="g" /> が全射なので <InlineMath math="\mathrm{Im}\, g = \mathbb{Z}/n\mathbb{Z}" /> で、これは <InlineMath math="\mathbb{Z}/n\mathbb{Z} \to 0" /> の核に等しい。よって短完全系列である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                両端の <InlineMath math="0" /> は、単射性と全射性を表しています。
            </p>

            <ContentBox type="proposition" title="Proposition 10.5-1 (完全性の意味)">
                <p>(1) <InlineMath math="0 \to A \xrightarrow{f} B" /> が完全であることは、<InlineMath math="f" /> が単射であることと同値である。</p>
                <p className="mt-2">(2) <InlineMath math="B \xrightarrow{g} C \to 0" /> が完全であることは、<InlineMath math="g" /> が全射であることと同値である。</p>
                <p className="mt-2">(3) <InlineMath math="0 \to A \xrightarrow{f} B \xrightarrow{g} C \to 0" /> が短完全系列ならば、<InlineMath math="A \cong f(A)" /> であり、<InlineMath math="C \cong B/f(A)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="0 \to A" /> の像は <InlineMath math="0" /> なので、完全性は <InlineMath math="\ker f = 0" /> であり、Proposition 10.2-1 より単射性と同値である。</p>
                <p className="mt-2">(2) <InlineMath math="C \to 0" /> の核は <InlineMath math="C" /> なので、完全性は <InlineMath math="\mathrm{Im}\, g = C" />、すなわち全射性である。</p>
                <p className="mt-2">(3) (1) より <InlineMath math="f" /> は単射なので <InlineMath math="A \cong f(A)" /> である。(2) より <InlineMath math="g" /> は全射で、<InlineMath math="\ker g = f(A)" /> なので、準同型定理より <InlineMath math="B/f(A) \cong C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                逆に、部分加群 <InlineMath math="A \subset B" /> があれば、包含写像と射影で短完全系列 <InlineMath math="0 \to A \to B \to B/A \to 0" /> が得られます。有限アーベル群の例を見ます。
            </p>

            <ContentBox type="example" title={<span>Example 10.5-2 (<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> を含む短完全系列)</span>}>
                <p><InlineMath math="f : \mathbb{Z}/2\mathbb{Z} \to \mathbb{Z}/4\mathbb{Z}" /> を <InlineMath math="f(\bar{a}) = \overline{2a}" />、<InlineMath math="g : \mathbb{Z}/4\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z}" /> を <InlineMath math="g(\bar{b}) = \bar{b}" />（<InlineMath math="2" /> を法とする類）とする。<InlineMath math="a \equiv a' \pmod 2" /> なら <InlineMath math="2a \equiv 2a' \pmod 4" /> なので <InlineMath math="f" /> は well-defined で、<InlineMath math="g" /> も同様である。</p>
                <BlockMath math="0 \to \mathbb{Z}/2\mathbb{Z} \xrightarrow{f} \mathbb{Z}/4\mathbb{Z} \xrightarrow{g} \mathbb{Z}/2\mathbb{Z} \to 0" />
                <p>において、<InlineMath math="f(\bar{1}) = \bar{2} \neq \bar{0}" /> なので <InlineMath math="f" /> は単射、<InlineMath math="g" /> は全射であり、<InlineMath math="\mathrm{Im}\, f = \{\bar{0}, \bar{2}\} = \ker g" /> である。よって短完全系列である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分裂</h2>

            <p className="leading-relaxed">
                短完全系列 <InlineMath math="0 \to A \to B \to C \to 0" /> があっても、<InlineMath math="B" /> が <InlineMath math="A \oplus C" /> と同型になるとは限りません。同型になるための条件を、逆向きの準同型で述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 10.5-1 (分裂補題)">
                <p>短完全系列 <InlineMath math="0 \to A \xrightarrow{f} B \xrightarrow{g} C \to 0" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="r \circ f = \mathrm{id}_A" /> となる準同型 <InlineMath math="r : B \to A" />（<b>レトラクション</b>）が存在する。</p>
                <p className="mt-2">(2) <InlineMath math="g \circ s = \mathrm{id}_C" /> となる準同型 <InlineMath math="s : C \to B" />（<b>切断</b>、section）が存在する。</p>
                <p className="mt-2">(3) 同型 <InlineMath math="h : B \to A \oplus C" /> で、任意の <InlineMath math="a \in A" />、<InlineMath math="b \in B" /> について <InlineMath math="h(f(a)) = (a, 0)" /> かつ <InlineMath math="h(b)" /> の第 2 成分が <InlineMath math="g(b)" /> となるものが存在する。</p>
                <p className="mt-2">これらが成り立つとき、短完全系列は<b>分裂する</b>（split）という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(3) <InlineMath math="\Rightarrow" /> (1), (2)：<InlineMath math="p_1, p_2" /> を <InlineMath math="A \oplus C" /> の成分への射影とし、<InlineMath math="r = p_1 \circ h" />、<InlineMath math="s(c) = h^{-1}(0, c)" /> とおく。<InlineMath math="r(f(a)) = p_1(a, 0) = a" /> であり、<InlineMath math="g(s(c)) = p_2(h(h^{-1}(0, c))) = c" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="\Rightarrow" /> (3)：<InlineMath math="h(b) = (r(b), g(b))" /> とおくと準同型で、<InlineMath math="h(f(a)) = (a, g(f(a))) = (a, 0)" /> である（<InlineMath math="g \circ f = 0" /> は中央での完全性から従う）。<InlineMath math="h(b) = 0" /> なら <InlineMath math="g(b) = 0" /> より <InlineMath math="b = f(a)" /> と書け、<InlineMath math="a = r(f(a)) = r(b) = 0" /> なので <InlineMath math="b = 0" /> である。<InlineMath math="(a, c)" /> が与えられたとき、<InlineMath math="g(b_0) = c" /> となる <InlineMath math="b_0" /> をとり、<InlineMath math="b = b_0 + f(a - r(b_0))" /> とおくと</p>
                <BlockMath math="\begin{aligned} r(b) &= r(b_0) + a - r(b_0) = a \\ g(b) &= g(b_0) = c \end{aligned}" />
                <p>なので <InlineMath math="h" /> は全射である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (3)：<InlineMath math="k(a, c) = f(a) + s(c)" /> で準同型 <InlineMath math="k : A \oplus C \to B" /> を定める。<InlineMath math="b \in B" /> について <InlineMath math="g(b - s(g(b))) = 0" /> なので <InlineMath math="b - s(g(b)) = f(a)" /> と書け、<InlineMath math="b = k(a, g(b))" /> となり <InlineMath math="k" /> は全射である。<InlineMath math="k(a, c) = 0" /> なら、<InlineMath math="g" /> を施して <InlineMath math="c = g(s(c)) = -g(f(a)) = 0" />、すると <InlineMath math="f(a) = 0" /> で <InlineMath math="a = 0" /> なので単射である。<InlineMath math="h = k^{-1}" /> とおくと <InlineMath math="h(f(a)) = (a, 0)" /> であり、<InlineMath math="g(k(a, c)) = c" /> より <InlineMath math="h(b)" /> の第 2 成分は <InlineMath math="g(b)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                分裂しない短完全系列の典型例が、Example 10.5-2 です。
            </p>

            <ContentBox type="example" title="Example 10.5-3 (分裂しない短完全系列)">
                <p>Example 10.5-2 の系列に切断 <InlineMath math="s : \mathbb{Z}/2\mathbb{Z} \to \mathbb{Z}/4\mathbb{Z}" /> があったとし、<InlineMath math="b = s(\bar{1})" /> とおく。<InlineMath math="2b = s(\bar{2}) = s(\bar{0}) = \bar{0}" /> なので <InlineMath math="b \in \{\bar{0}, \bar{2}\}" /> だが、どちらも <InlineMath math="g(b) = \bar{0} \neq \bar{1}" /> となり <InlineMath math="g \circ s = \mathrm{id}" /> に反する。よってこの系列は分裂しない。実際、<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> は <InlineMath math="2 \cdot \bar{1} \neq \bar{0}" /> となる元をもつが、<InlineMath math="\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}" /> のすべての元 <InlineMath math="x" /> は <InlineMath math="2x = 0" /> を満たすので、両者は同型でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一方、右端が自由加群なら、短完全系列は必ず分裂します。
            </p>

            <ContentBox type="proposition" title="Proposition 10.5-2 (自由加群への短完全系列は分裂する)">
                <p>短完全系列 <InlineMath math="0 \to A \xrightarrow{f} B \xrightarrow{g} C \to 0" /> で <InlineMath math="C" /> が自由加群ならば、この系列は分裂する。特に <InlineMath math="B \cong A \oplus C" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(e_i)_{i \in \Lambda}" /> を <InlineMath math="C" /> の基底とする。<InlineMath math="g" /> は全射なので、各 <InlineMath math="i" /> について <InlineMath math="g(b_i) = e_i" /> となる <InlineMath math="b_i \in B" /> を選べる。Proposition 10.3-2 より <InlineMath math="s(e_i) = b_i" /> を満たす準同型 <InlineMath math="s : C \to B" /> がある。<InlineMath math="g \circ s" /> と <InlineMath math="\mathrm{id}_C" /> はともに <InlineMath math="e_i" /> を <InlineMath math="e_i" /> に写すので、Proposition 10.3-2 の一意性より等しい。よって <InlineMath math="s" /> は切断であり、Theorem 10.5-1 より系列は分裂する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的に切断とレトラクションを作ってみます。
            </p>

            <ContentBox type="example" title={<span>Example 10.5-4 (<InlineMath math="\mathbb{Z}^2 \to \mathbb{Z}" /> の切断)</span>}>
                <p><InlineMath math="f(n) = (n, -n)" />、<InlineMath math="g(a, b) = a + b" /> とすると</p>
                <BlockMath math="0 \to \mathbb{Z} \xrightarrow{f} \mathbb{Z}^2 \xrightarrow{g} \mathbb{Z} \to 0" />
                <p>は短完全系列である（<InlineMath math="f" /> は単射、<InlineMath math="g" /> は全射で、<InlineMath math="\ker g = \{(a, -a)\} = \mathrm{Im}\, f" />）。右端の <InlineMath math="\mathbb{Z}" /> は基底 <InlineMath math="\{1\}" /> をもつ自由加群で、<InlineMath math="g(1, 0) = 1" /> なので、<InlineMath math="s(c) = (c, 0)" /> が切断である。対応するレトラクションは <InlineMath math="r(a, b) = -b" /> で、<InlineMath math="r(f(n)) = -(-n) = n" /> である。直和分解は</p>
                <BlockMath math="(a, b) = f(-b) + s(a + b)" />
                <p>で与えられ、<InlineMath math="\mathbb{Z}^2 = f(\mathbb{Z}) \oplus s(\mathbb{Z})" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                短完全系列と分裂の考え方は、群の拡大の理論やホモロジー代数につながります。
            </p>

            <ContentBox type="remark" title="群の拡大とホモロジー代数">
                <p>群の短完全系列 <InlineMath math="1 \to N \to G \to Q \to 1" /> は、<InlineMath math="G" /> が <InlineMath math="N" /> の <InlineMath math="Q" /> による拡大であることを表します（3-8 群論II §4.4）。非可換な群では、切断があっても <InlineMath math="G" /> は直積ではなく半直積になり、Theorem 10.5-1 の (1) と (2) は同値ではなくなります。加群は可換なので、両者が一致して直和分解が得られるのです。分裂しない拡大がどれだけあるかは、5-13 ホモロジー代数で導入される <InlineMath math="\mathrm{Ext}" /> 群によって測られます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§10.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>像が次の核に一致する準同型の列を完全系列といい、<InlineMath math="0 \to A \to B \to C \to 0" /> を短完全系列という。</li>
                    <li>短完全系列では <InlineMath math="A \to B" /> は単射、<InlineMath math="B \to C" /> は全射で、<InlineMath math="C \cong B/A" /> である。</li>
                    <li>レトラクション、切断、両立する直和分解 <InlineMath math="B \cong A \oplus C" /> の存在は同値であり、このとき系列は分裂するという。</li>
                    <li><InlineMath math="0 \to \mathbb{Z}/2\mathbb{Z} \to \mathbb{Z}/4\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \to 0" /> は分裂しないが、右端が自由加群なら必ず分裂する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
