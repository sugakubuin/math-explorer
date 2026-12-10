import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExactSequencesAlgebra() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">特異ホモロジーは、定義から直接計算することが難しいので、計算を助ける道具が必要です。その中心になるのが、完全系列です。空間を部分空間とその残りに分けたとき、全体のホモロジー群が、部分のホモロジー群で、どのように決まるかを、完全系列が記述します。本節では、その代数的な準備として、完全系列、蛇の補題、チェイン複体の短完全系列から得られる長完全系列、および五項補題を扱います。これらは、アーベル群に対して証明しますが、他の代数系でも、同様に成り立ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全系列と蛇の補題</h2>

            <p className="leading-relaxed">加群の完全系列は、すでに登場しています（3-9 環論 の Definition 10.5-1）。ここでは、アーベル群の場合を、改めて確認します。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (完全系列)">
                <p>アーベル群と準同型の列 <InlineMath math="\cdots \to A_{k-1} \xrightarrow{f_{k-1}} A_k \xrightarrow{f_k} A_{k+1} \to \cdots" /> が、各 <InlineMath math="k" /> で次を満たすとき、<b>完全（exact）</b>であるという。</p>
                <BlockMath math="\mathrm{im}\, f_{k-1} = \ker f_k" />
                <p>列 <InlineMath math="0 \to A \xrightarrow{i} B \xrightarrow{p} C \to 0" /> が完全であるとき、<b>短完全系列（short exact sequence）</b>という。これは、<InlineMath math="i" /> が単射、<InlineMath math="p" /> が全射で、<InlineMath math="\mathrm{im}\, i = \ker p" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (完全系列の例)">
                <p>(1) <InlineMath math="0 \to \mathbb{Z} \xrightarrow{\times 2} \mathbb{Z} \to \mathbb{Z}/2 \to 0" /> は短完全系列である。</p>
                <p>(2) 部分群 <InlineMath math="A \subset B" /> について、<InlineMath math="0 \to A \to B \to B/A \to 0" /> は短完全系列である。</p>
                <p>(3) 準同型 <InlineMath math="f : A \to B" /> について、<InlineMath math="0 \to \ker f \to A \to B \to \mathrm{coker}\, f \to 0" /> は完全である。ここで、<InlineMath math="\mathrm{coker}\, f = B / \mathrm{im}\, f" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">完全な行をもつ可換図式から、核と余核の完全系列が得られます。これが蛇の補題で、長完全系列の証明の原型になります。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (蛇の補題)">
                <p>アーベル群の可換図式で、2つの行が次のように完全であるとする。</p>
                <BlockMath math="\begin{array}{ccccccccc} & A' & \xrightarrow{i} & A & \xrightarrow{p} & A'' & \to & 0 \\ & \downarrow f' & & \downarrow f & & \downarrow f'' & & \\ 0 & \to & B' & \xrightarrow{j} & B & \xrightarrow{q} & B'' & & \end{array}" />
                <p>このとき、準同型 <InlineMath math="\delta : \ker f'' \to \mathrm{coker}\, f'" /> が存在して、次の列は完全である。</p>
                <BlockMath math="\ker f' \to \ker f \to \ker f'' \xrightarrow{\ \delta\ } \mathrm{coker}\, f' \to \mathrm{coker}\, f \to \mathrm{coker}\, f''" />
                <p>さらに、<InlineMath math="i" /> が単射ならば、<InlineMath math="\ker f' \to \ker f" /> も単射で、<InlineMath math="q" /> が全射ならば、<InlineMath math="\mathrm{coker}\, f \to \mathrm{coker}\, f''" /> も全射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b><InlineMath math="\delta" /> の定義。</b> <InlineMath math="x'' \in \ker f''" /> をとる。<InlineMath math="p" /> は全射なので、<InlineMath math="p(a) = x''" /> となる <InlineMath math="a \in A" /> がある。<InlineMath math="q f(a) = f'' p(a) = 0" /> より、<InlineMath math="f(a) \in \ker q = \mathrm{im}\, j" /> で、<InlineMath math="j" /> は単射なので、<InlineMath math="f(a) = j(b')" /> となる <InlineMath math="b' \in B'" /> が、ただ1つ決まる。<InlineMath math="\delta(x'') = [b'] \in \mathrm{coker}\, f'" /> と定める。<InlineMath math="a" /> の取り方によらないことは、次のとおりである。別の <InlineMath math="a_1" /> は、<InlineMath math="a_1 = a + i(a')" /> と書ける（<InlineMath math="\ker p = \mathrm{im}\, i" />）。このとき <InlineMath math="f(a_1) = j(b') + j f'(a')" /> なので、<InlineMath math="b'_1 = b' + f'(a')" /> で、<InlineMath math="\mathrm{coker}\, f'" /> での類は等しい。準同型であることは明らかである。</p>
                <p><b><InlineMath math="\ker f'' " /> での完全性。</b> <InlineMath math="x'' = p(a)" />、<InlineMath math="a \in \ker f" /> ならば、<InlineMath math="b' = 0" /> で、<InlineMath math="\delta(x'') = 0" /> である。逆に <InlineMath math="\delta(x'') = 0" /> ならば、<InlineMath math="b' = f'(a')" /> となる <InlineMath math="a'" /> がある。<InlineMath math="f(a - i(a')) = j(b') - j f'(a') = 0" /> で、<InlineMath math="p(a - i(a')) = x''" /> なので、<InlineMath math="x''" /> は <InlineMath math="\ker f \to \ker f''" /> の像に入る。</p>
                <p><b><InlineMath math="\mathrm{coker}\, f'" /> での完全性。</b> <InlineMath math="\delta(x'')" /> の像は、<InlineMath math="[j(b')] = [f(a)] = 0" /> である。逆に、<InlineMath math="[b'] \in \mathrm{coker}\, f'" /> が <InlineMath math="\mathrm{coker}\, f" /> で0になるなら、<InlineMath math="j(b') = f(a)" /> となる <InlineMath math="a" /> がある。<InlineMath math="f'' p(a) = q f(a) = q j(b') = 0" /> なので、<InlineMath math="p(a) \in \ker f''" /> で、<InlineMath math="\delta(p(a)) = [b']" /> である。</p>
                <p><b>残りの完全性。</b> <InlineMath math="\ker f" /> では、<InlineMath math="a \in \ker f" /> で <InlineMath math="p(a) = 0" /> ならば、<InlineMath math="a = i(a')" /> で、<InlineMath math="j f'(a') = f(a) = 0" />、<InlineMath math="j" /> の単射性から <InlineMath math="a' \in \ker f'" /> である。<InlineMath math="\mathrm{coker}\, f" /> では、<InlineMath math="[b]" /> の像 <InlineMath math="q(b)" /> が <InlineMath math="\mathrm{im}\, f''" /> に入る、すなわち <InlineMath math="q(b) = f''(p(a)) = q f(a)" /> ならば、<InlineMath math="b - f(a) \in \ker q = \mathrm{im}\, j" /> で、<InlineMath math="[b]" /> は <InlineMath math="\mathrm{coker}\, f'" /> の像に入る。最後の2つの主張は、定義から明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">蛇の補題が実際にはたらく例を見ます。</p>

            <ContentBox type="example" title="Example 3.3-2 (蛇の補題の例)">
                <p>Example 3.3-1 (1) の短完全系列を、上下の行に取り、縦の写像をすべて2倍写像 <InlineMath math="\times 2" /> とする。<InlineMath math="\ker f' = \ker f = 0" />、<InlineMath math="\ker f'' = \mathbb{Z}/2" />（<InlineMath math="\mathbb{Z}/2" /> 上の2倍写像は0写像）、<InlineMath math="\mathrm{coker}\, f' = \mathrm{coker}\, f = \mathbb{Z}/2" />、<InlineMath math="\mathrm{coker}\, f'' = \mathbb{Z}/2" /> である。蛇の補題の列は、<InlineMath math="0 \to \mathbb{Z}/2 \xrightarrow{\delta} \mathbb{Z}/2 \xrightarrow{0} \mathbb{Z}/2 \to \mathbb{Z}/2 \to 0" /> で、<InlineMath math="\delta" /> が同型になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チェイン複体の長完全系列</h2>

            <p className="leading-relaxed">空間とその部分空間について、チェイン複体の短完全系列が現れます（§3.4）。そのホモロジー群は、長完全系列で結ばれます。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (チェイン複体の短完全系列)">
                <p>チェイン複体の鎖写像 <InlineMath math="i : A_* \to B_*" />、<InlineMath math="p : B_* \to C_*" /> で、各次数で <InlineMath math="0 \to A_n \to B_n \to C_n \to 0" /> が短完全系列であるものを、<b>チェイン複体の短完全系列</b>といい、<InlineMath math="0 \to A_* \to B_* \to C_* \to 0" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (チェイン複体の短完全系列の例)">
                <p>単体的複体 <InlineMath math="K" /> の部分複体 <InlineMath math="L" /> について、<InlineMath math="0 \to C_*(L) \to C_*(K) \to C_*(K)/C_*(L) \to 0" /> は、チェイン複体の短完全系列である。これは、各次数で、基底の一部を取り出す形をしている。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、短完全系列から、ホモロジー群の長い完全系列が得られることを主張します。ホモロジーの計算の、最も強力な道具の1つです。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (ホモロジーの長完全系列)">
                <p><InlineMath math="0 \to A_* \xrightarrow{i} B_* \xrightarrow{p} C_* \to 0" /> を、チェイン複体の短完全系列とする。このとき、準同型 <InlineMath math="\partial : H_n(C_*) \to H_{n-1}(A_*)" />（<b>連結準同型</b>、connecting homomorphism）が存在して、次の列が完全である。</p>
                <BlockMath math="\cdots \to H_n(A) \xrightarrow{i_*} H_n(B) \xrightarrow{p_*} H_n(C) \xrightarrow{\ \partial\ } H_{n-1}(A) \to \cdots" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>連結準同型の定義。</b> サイクル <InlineMath math="c \in C_n" /> をとる。<InlineMath math="p" /> は全射なので、<InlineMath math="p(b) = c" /> となる <InlineMath math="b \in B_n" /> がある。<InlineMath math="p(\partial b) = \partial c = 0" /> より、<InlineMath math="\partial b = i(a)" />（<InlineMath math="a \in A_{n-1}" />）で、<InlineMath math="i(\partial a) = \partial i(a) = \partial\partial b = 0" /> と <InlineMath math="i" /> の単射性から、<InlineMath math="\partial a = 0" /> である。<InlineMath math="\partial [c] = [a]" /> と定める。<InlineMath math="b" /> の別の取り方 <InlineMath math="b_1" /> では、<InlineMath math="b_1 - b \in \ker p = \mathrm{im}\, i" />、すなわち <InlineMath math="b_1 = b + i(a_2)" /> なので、<InlineMath math="a_1 = a + \partial a_2" /> で、類は変わらない。<InlineMath math="c" /> を <InlineMath math="c + \partial c'" /> に取り替えても、<InlineMath math="b" /> を <InlineMath math="b + b'" />（<InlineMath math="p(b') = c'" />）に取り替えるだけなので、<InlineMath math="a" /> は <InlineMath math="\partial b'" /> の分だけ変わり、類は変わらない。よって <InlineMath math="\partial" /> は well-defined な準同型である。</p>
                <p><b><InlineMath math="H_n(B)" /> での完全性。</b> <InlineMath math="p_* i_* = 0" /> は明らかである。<InlineMath math="p_*[b] = 0" /> とする。<InlineMath math="p(b) = \partial c'" /> と書け、<InlineMath math="c' = p(b')" /> となる <InlineMath math="b'" /> をとると、<InlineMath math="p(b - \partial b') = 0" /> である。したがって <InlineMath math="b - \partial b' = i(a)" /> で、<InlineMath math="i(\partial a) = \partial(b - \partial b') = 0" /> から <InlineMath math="a" /> はサイクルで、<InlineMath math="[b] = i_*[a]" /> である。</p>
                <p><b><InlineMath math="H_n(C)" /> での完全性。</b> <InlineMath math="[c] = p_*[b]" />（<InlineMath math="b" /> はサイクル）ならば、定義で <InlineMath math="\partial b = 0" /> より <InlineMath math="a = 0" /> で、<InlineMath math="\partial p_* = 0" /> である。逆に <InlineMath math="\partial [c] = 0" /> とする。上の記号で、<InlineMath math="a = \partial a'" /> と書ける。<InlineMath math="\partial(b - i(a')) = i(a) - i(\partial a') = 0" /> なので、<InlineMath math="b - i(a')" /> はサイクルで、<InlineMath math="p(b - i(a')) = c" /> である。よって <InlineMath math="[c] = p_*[b - i(a')]" /> である。</p>
                <p><b><InlineMath math="H_{n-1}(A)" /> での完全性。</b> <InlineMath math="i_* \partial [c] = [i(a)] = [\partial b] = 0" /> である。逆に、<InlineMath math="a" /> がサイクルで <InlineMath math="i(a) = \partial b" /> とする。<InlineMath math="\partial p(b) = p(i(a)) = 0" /> なので、<InlineMath math="p(b)" /> はサイクルで、定義より <InlineMath math="\partial [p(b)] = [a]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">連結準同型は、短完全系列の間の写像と整合します。これは、あとで、写像の誘導する準同型と完全系列を比べるときに、本質的に使われます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (連結準同型の自然性)">
                <p>チェイン複体の2つの短完全系列 <InlineMath math="0 \to A \to B \to C \to 0" />、<InlineMath math="0 \to A' \to B' \to C' \to 0" /> と、それらの間の鎖写像の可換図式 <InlineMath math="(\alpha, \beta, \gamma)" /> があるとき、長完全系列の図式は可換である。特に、次が成り立つ。</p>
                <BlockMath math="\partial' \circ \gamma_* = \alpha_* \circ \partial" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H_n(A) \to H_n(B) \to H_n(C)" /> の各辺は、鎖写像が誘導するので、可換性は明らかである。連結準同型については、サイクル <InlineMath math="c" />、その持ち上げ <InlineMath math="b" />、<InlineMath math="\partial b = i(a)" /> に対して、<InlineMath math="\gamma(c)" /> の持ち上げとして <InlineMath math="\beta(b)" /> がとれ、<InlineMath math="\partial \beta(b) = \beta(i(a)) = i'(\alpha(a))" /> である。よって <InlineMath math="\partial' [\gamma(c)] = [\alpha(a)] = \alpha_* \partial [c]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">五項補題</h2>

            <p className="leading-relaxed">2つの完全系列の間の準同型が、両端近くで同型ならば、真ん中でも同型であることを保証するのが、五項補題です。長完全系列を比べて、ホモロジー群の同型を導くときに、繰り返し使います。</p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (五項補題)">
                <p>行が完全な、アーベル群の可換図式</p>
                <BlockMath math="\begin{array}{ccccccccc} A_1 & \to & A_2 & \to & A_3 & \to & A_4 & \to & A_5 \\ \downarrow \alpha_1 & & \downarrow \alpha_2 & & \downarrow \alpha_3 & & \downarrow \alpha_4 & & \downarrow \alpha_5 \\ B_1 & \to & B_2 & \to & B_3 & \to & B_4 & \to & B_5 \end{array}" />
                <p>で、<InlineMath math="\alpha_1, \alpha_2, \alpha_4, \alpha_5" /> が同型ならば、<InlineMath math="\alpha_3" /> も同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>横の写像を、左から順に <InlineMath math="f_1, f_2, f_3, f_4" />（上の行）、<InlineMath math="g_1, g_2, g_3, g_4" />（下の行）と書く。</p>
                <p><b>単射性。</b> <InlineMath math="\alpha_3(x) = 0" /> とする。<InlineMath math="\alpha_4 f_3(x) = g_3 \alpha_3(x) = 0" /> で、<InlineMath math="\alpha_4" /> は単射なので、<InlineMath math="f_3(x) = 0" /> である。したがって、<InlineMath math="x = f_2(y)" /> となる <InlineMath math="y \in A_2" /> がある。<InlineMath math="g_2 \alpha_2(y) = \alpha_3 f_2(y) = 0" /> なので、<InlineMath math="\alpha_2(y) = g_1(z)" /> となる <InlineMath math="z \in B_1" /> がある。<InlineMath math="\alpha_1" /> が全射なので、<InlineMath math="z = \alpha_1(w)" /> で、<InlineMath math="\alpha_2(y - f_1(w)) = 0" /> となり、<InlineMath math="\alpha_2" /> の単射性から <InlineMath math="y = f_1(w)" /> で、<InlineMath math="x = f_2 f_1(w) = 0" /> である。</p>
                <p><b>全射性。</b> <InlineMath math="u \in B_3" /> とする。<InlineMath math="g_3(u) \in B_4" /> は、<InlineMath math="\alpha_4" /> が全射なので、<InlineMath math="g_3(u) = \alpha_4(v)" /> と書ける。<InlineMath math="\alpha_5 f_4(v) = g_4 \alpha_4(v) = g_4 g_3(u) = 0" /> で、<InlineMath math="\alpha_5" /> の単射性から <InlineMath math="f_4(v) = 0" /> で、<InlineMath math="v = f_3(x)" /> となる <InlineMath math="x \in A_3" /> がある。<InlineMath math="g_3(u - \alpha_3(x)) = \alpha_4(v) - \alpha_4 f_3(x) = 0" /> なので、<InlineMath math="u - \alpha_3(x) = g_2(t)" /> となる <InlineMath math="t \in B_2" /> がある。<InlineMath math="\alpha_2" /> が全射なので <InlineMath math="t = \alpha_2(s)" /> で、<InlineMath math="u = \alpha_3(x) + \alpha_3 f_2(s) = \alpha_3(x + f_2(s))" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完全系列を使った計算の進め方を、まとめておきます。</p>

            <ContentBox type="remark" title="完全系列の使い方">
                <p>完全系列を使った計算は、典型的には、次の流れで進みます。(1) 計算したい空間 <InlineMath math="X" /> を含む短完全系列（またはそのホモロジーの長完全系列）を用意する。(2) 他の項が既知なら、完全性から、<InlineMath math="H_n(X)" /> の情報（上下の項の消滅による同型や、核・余核の同定）を読み取る。(3) 2つの完全系列の間に写像があれば、五項補題で、同型を導く。この3段階を、§3.4 以降で、何度も使います。ホモロジー代数では、これらが、導来関手の枠組みとして一般化されます。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完全系列は、各項で、像と核が一致する列である（Definition 3.3-1）。</li>
                    <li>蛇の補題は、可換図式から、核と余核の完全系列と、連結準同型 <InlineMath math="\delta" /> を与える（Theorem 3.3-1）。</li>
                    <li>チェイン複体の短完全系列は、ホモロジー群の長完全系列を導く（Theorem 3.3-2）。</li>
                    <li>連結準同型は自然である（Proposition 3.3-1）。</li>
                    <li>五項補題は、完全系列の間の写像が、両端近くで同型ならば、真ん中でも同型になることを保証する（Proposition 3.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
