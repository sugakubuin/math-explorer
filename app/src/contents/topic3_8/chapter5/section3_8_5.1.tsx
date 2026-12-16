import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function FreeGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                群を生成元で記述するとき、生成元どうしに成り立つ関係式が群の構造を決めます。たとえば二面体群は <InlineMath math="r^n = e" />、<InlineMath math="s^2 = e" />、<InlineMath math="srs^{-1} = r^{-1}" /> で特徴づけられます。この章では、関係式を 1 つも課さない「最も自由な」群である自由群を構成し、それを関係式で割ることで群を記述する方法を学びます。この節では、自由群を簡約語で具体的に構成し、その本質が普遍性にあることを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">簡約語による構成</h2>

            <p className="leading-relaxed">
                集合 <InlineMath math="S" /> の各元 <InlineMath math="s" /> に対して、新しい記号 <InlineMath math="s^{-1}" /> を用意し、<InlineMath math="S^{-1} = \{s^{-1} \mid s \in S\}" /> とします。<InlineMath math="S \cup S^{-1}" /> の元を文字と呼び、文字 <InlineMath math="x" /> に対して <InlineMath math="x = s" /> なら <InlineMath math="x^{-1} = s^{-1}" />、<InlineMath math="x = s^{-1}" /> なら <InlineMath math="x^{-1} = s" /> と定めます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (語と簡約語)">
                <p>文字の有限列 <InlineMath math="x_1x_2 \cdots x_k" />（<InlineMath math="x_i \in S \cup S^{-1}" />、<InlineMath math="k \geq 0" />）を語（word）という。<InlineMath math="k = 0" /> の語を空語といい、<InlineMath math="1" /> で表す。隣り合う 2 文字が <InlineMath math="xx^{-1}" /> の形になる箇所を含まない語を簡約語（reduced word）という。語から <InlineMath math="xx^{-1}" /> の形の 2 文字を取り除く操作を簡約という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (簡約の順序)">
                <p><InlineMath math="S = \{a, b\}" /> とし、語 <InlineMath math="w = abb^{-1}a^{-1}ab" /> を簡約する。<InlineMath math="bb^{-1}" /> を先に消すと <InlineMath math="aa^{-1}ab" /> となり、次に <InlineMath math="aa^{-1}" /> を消して <InlineMath math="ab" /> を得る。<InlineMath math="a^{-1}a" /> を先に消すと <InlineMath math="abb^{-1}b" /> となり、<InlineMath math="bb^{-1}" /> または <InlineMath math="b^{-1}b" /> を消してやはり <InlineMath math="ab" /> を得る。どちらの順序でも、それ以上簡約できない語は <InlineMath math="ab" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                簡約語 <InlineMath math="u, v" /> をつないだ語 <InlineMath math="uv" /> は簡約語とは限らないので、簡約してから積とします。簡約の結果が消す順序によらないこと、そして結合律が成り立つことを直接示すのは煩雑です。ファン・デル・ヴェルデンによる次の証明は、簡約語を置換として実現することでこれを回避します。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (簡約語のなす群)">
                <p>簡約語全体の集合を <InlineMath math="F(S)" /> とする。任意の語は、簡約の順序によらない簡約語 <InlineMath math="\mathrm{red}(w)" /> に簡約される。<InlineMath math="u \cdot v = \mathrm{red}(uv)" /> と定めると、<InlineMath math="F(S)" /> は空語 <InlineMath math="1" /> を単位元とする群であり、<InlineMath math="x_1 \cdots x_k" /> の逆元は <InlineMath math="x_k^{-1} \cdots x_1^{-1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>文字 <InlineMath math="x" /> について、写像 <InlineMath math="L_x : F(S) \to F(S)" /> を次で定める。簡約語 <InlineMath math="w" /> が <InlineMath math="x^{-1}" /> で始まるなら、その先頭の文字を取り除いたものを <InlineMath math="L_x(w)" /> とし、そうでなければ <InlineMath math="L_x(w) = xw" />（これは簡約語）とする。場合分けで確かめると <InlineMath math="L_x \circ L_{x^{-1}} = L_{x^{-1}} \circ L_x = \mathrm{id}" /> なので、<InlineMath math="L_x" /> は <InlineMath math="F(S)" /> の置換である。</p>
                <p className="mt-4">任意の語 <InlineMath math="w = x_1 \cdots x_k" /> に置換 <InlineMath math="L_w = L_{x_1} \circ \cdots \circ L_{x_k}" /> を対応させる。<InlineMath math="xx^{-1}" /> を取り除いても <InlineMath math="L_x \circ L_{x^{-1}} = \mathrm{id}" /> より <InlineMath math="L_w" /> は変わらないので、<InlineMath math="w" /> からどのような順序で簡約して得た簡約語 <InlineMath math="w'" /> も <InlineMath math="L_{w'} = L_w" /> を満たす。一方、簡約語 <InlineMath math="w'" /> については、右の文字から順に空語に作用させると先頭に文字が付け加わっていくだけなので、<InlineMath math="L_{w'}(1) = w'" /> である。よって <InlineMath math="w' = L_w(1)" /> は簡約の順序によらず、これを <InlineMath math="\mathrm{red}(w)" /> とおけばよい。</p>
                <p className="mt-4">簡約語 <InlineMath math="w" /> に置換 <InlineMath math="L_w" /> を対応させる写像 <InlineMath math="\Lambda" /> は、<InlineMath math="L_w(1) = w" /> より単射である。その像を <InlineMath math="\mathcal{L}" /> とすると、<InlineMath math="L_u \circ L_v = L_{uv} = L_{\mathrm{red}(uv)}" /> なので <InlineMath math="\mathcal{L}" /> は合成で閉じており、<InlineMath math="\Lambda(u \cdot v) = \Lambda(u) \circ \Lambda(v)" /> が成り立つ。<InlineMath math="L_1 = \mathrm{id}" /> であり、<InlineMath math="w^{-1} = x_k^{-1} \cdots x_1^{-1}" /> は簡約語で <InlineMath math="L_w \circ L_{w^{-1}} = \mathrm{id}" /> を満たす。よって <InlineMath math="\mathcal{L}" /> は置換群の部分群であり、<InlineMath math="\Lambda" /> は演算を保つ全単射なので、<InlineMath math="F(S)" /> も群で、単位元と逆元は主張のとおりである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                以下では <InlineMath math="s \in S" /> を 1 文字の簡約語と同一視し、<InlineMath math="S \subset F(S)" /> とみなします。<InlineMath math="F(S)" /> は <InlineMath math="S" /> で生成されます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-2 (自由群)">
                <p>Proposition 5.1-1 の群 <InlineMath math="F(S)" /> を、<InlineMath math="S" /> 上の自由群（free group）という。<InlineMath math="|S| = n" /> のとき、<InlineMath math="F(S)" /> を階数（rank）<InlineMath math="n" /> の自由群といい、<InlineMath math="F_n" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (階数 1 と 2 の自由群)">
                <p>(1) <InlineMath math="S = \{a\}" /> のとき、簡約語は <InlineMath math="a^m" />（<InlineMath math="m > 0" /> なら <InlineMath math="a" /> を <InlineMath math="m" /> 個、<InlineMath math="m < 0" /> なら <InlineMath math="a^{-1}" /> を <InlineMath math="|m|" /> 個並べたもの、<InlineMath math="m = 0" /> なら空語）であり、<InlineMath math="a^m \cdot a^{m'} = a^{m + m'}" /> である。よって <InlineMath math="F_1 \cong \mathbb{Z}" /> である。</p>
                <p>(2) <InlineMath math="S = \{a, b\}" /> のとき、<InlineMath math="ab" /> と <InlineMath math="ba" /> は異なる簡約語なので <InlineMath math="ab \neq ba" /> であり、<InlineMath math="F_2" /> は非可換である。交換子 <InlineMath math="aba^{-1}b^{-1}" /> は簡約語で空語でないので、<InlineMath math="F_2" /> の単位元でない。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>自由群 <InlineMath math="F_2=\langle a,b\rangle" /> のケーリー・グラフ（長さ 2 まで）。<InlineMath math="ab\ne ba" /> であり、長さ 2 の簡約語は 12 個ある。</>}>
                <Fig5_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍性</h2>

            <p className="leading-relaxed">
                自由群の「自由さ」は、生成元を任意の群のどの元に送っても準同型に延長できる、という性質で表されます。これを普遍性（universal property）といいます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (自由群の普遍性)">
                <p>任意の群 <InlineMath math="G" /> と写像 <InlineMath math="f : S \to G" /> について、<InlineMath math="\bar{f}(s) = f(s)" />（<InlineMath math="s \in S" />）を満たす準同型 <InlineMath math="\bar{f} : F(S) \to G" /> がただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(s^{-1}) = f(s)^{-1}" /> と定めて <InlineMath math="f" /> を文字全体に広げ、任意の語 <InlineMath math="w = x_1 \cdots x_k" /> に対して <InlineMath math="\tilde{f}(w) = f(x_1) \cdots f(x_k)" />（空語には <InlineMath math="e" />）とおく。<InlineMath math="f(x)f(x^{-1}) = e" /> なので、<InlineMath math="xx^{-1}" /> を取り除いても <InlineMath math="\tilde{f}" /> の値は変わらず、<InlineMath math="\tilde{f}(\mathrm{red}(w)) = \tilde{f}(w)" /> である。<InlineMath math="\bar{f}" /> を <InlineMath math="\tilde{f}" /> の <InlineMath math="F(S)" /> への制限とすると、簡約語 <InlineMath math="u, v" /> について</p>
                <BlockMath math="\begin{aligned} \bar{f}(u \cdot v) &= \tilde{f}(\mathrm{red}(uv)) = \tilde{f}(uv) \\ &= \tilde{f}(u)\,\tilde{f}(v) = \bar{f}(u)\,\bar{f}(v) \end{aligned}" />
                <p>なので <InlineMath math="\bar{f}" /> は準同型であり、<InlineMath math="\bar{f}(s) = f(s)" /> を満たす。一意性：<InlineMath math="F(S)" /> は <InlineMath math="S" /> で生成されるので、準同型は <InlineMath math="S" /> 上の値で決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                普遍性を使うと、自由群から具体的な群への準同型が簡単に作れます。
            </p>

            <ContentBox type="example" title={<span>Example 5.1-3 (<InlineMath math="F_2" /> から <InlineMath math="S_3" /> への準同型)</span>}>
                <p><InlineMath math="F_2 = F(\{a, b\})" /> から <InlineMath math="S_3" /> への準同型 <InlineMath math="\bar{f}" /> を、<InlineMath math="a \mapsto (1\,2)" />、<InlineMath math="b \mapsto (1\,2\,3)" /> で定める。<InlineMath math="(1\,2)" /> と <InlineMath math="(1\,2\,3)" /> は <InlineMath math="S_3" /> を生成するので、<InlineMath math="\bar{f}" /> は全射である。交換子の像は、<InlineMath math="(1\,2)(1\,2\,3)(1\,2)^{-1} = (2\,1\,3) = (1\,3\,2)" />（2-8 群論I の Proposition 7.1-4）より</p>
                <BlockMath math="\bar{f}(aba^{-1}b^{-1}) = (1\,3\,2)(1\,3\,2) = (1\,2\,3)" />
                <p>である。<InlineMath math="F_2" /> では単位元でない交換子が、<InlineMath math="S_3" /> でも単位元でない元に写っている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                普遍性から、すべての群は自由群を割って得られることがわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 5.1-1 (任意の群は自由群の商群)">
                <p>任意の群 <InlineMath math="G" /> は、ある自由群の商群と同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> の生成系 <InlineMath math="S" />（たとえば <InlineMath math="G" /> 全体）をとり、包含写像 <InlineMath math="S \to G" /> に Theorem 5.1-1 を適用して準同型 <InlineMath math="\bar{f} : F(S) \to G" /> を得る。像は <InlineMath math="S" /> を含む部分群なので <InlineMath math="G" /> 全体であり、<InlineMath math="\bar{f}" /> は全射である。第一同型定理（2-8 群論I の Theorem 6.1-1）より <InlineMath math="F(S)/\ker \bar{f} \cong G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                階数は自由群の同型不変量です。これも普遍性を使って、準同型の個数を数えることで示せます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (階数の一意性)">
                <p>有限集合 <InlineMath math="S, T" /> について <InlineMath math="F(S) \cong F(T)" /> なら、<InlineMath math="|S| = |T|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.1-1 より、<InlineMath math="F(S)" /> から <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> への準同型は写像 <InlineMath math="S \to \mathbb{Z}/2\mathbb{Z}" /> と一対一に対応するので、その個数は <InlineMath math="2^{|S|}" /> である。同型な群からある群への準同型の個数は等しいので、<InlineMath math="2^{|S|} = 2^{|T|}" />、すなわち <InlineMath math="|S| = |T|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明で使った数え上げを、階数 2 の場合に確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 5.1-4 (<InlineMath math="F_2" /> から <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> への準同型)</span>}>
                <p><InlineMath math="F_2 = F(\{a, b\})" /> から <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> への準同型は、<InlineMath math="(a, b)" /> の行き先 <InlineMath math="(0, 0)" />、<InlineMath math="(0, 1)" />、<InlineMath math="(1, 0)" />、<InlineMath math="(1, 1)" /> で決まり、ちょうど 4 個ある。たとえば <InlineMath math="(1, 1)" /> に対応する準同型は、簡約語をその長さの偶奇に送る。一方 <InlineMath math="F_3" /> からは 8 個あるので、<InlineMath math="F_2 \not\cong F_3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                自由群は代数だけでなく、図形の性質を調べる場面にも自然に現れます。
            </p>

            <ContentBox type="remark" title="自由群と図形">
                <p>2 つの円を 1 点で貼り合わせた 8 の字形の図形を考えます。貼り合わせた点から出発して戻ってくる道を、連続変形で移り合うものを同一視して集めると、道をつなぐ操作で群（基本群）になります。この群は、2 つの円をそれぞれ 1 周する道 <InlineMath math="a, b" /> で生成される自由群 <InlineMath math="F_2" /> です。簡約語 <InlineMath math="aba^{-1}b^{-1}" /> は、円を順にたどる道に対応します。基本群と被覆空間の理論は位相幾何学で扱い、§5.4 の定理の証明にも使われます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「自由群の構成と普遍性」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「群の表示」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>集合 <InlineMath math="S" /> 上の自由群 <InlineMath math="F(S)" /> は、簡約語全体に「つないで簡約する」積を入れた群である。簡約の結果は順序によらない。</li>
                    <li>自由群の普遍性：写像 <InlineMath math="S \to G" /> は準同型 <InlineMath math="F(S) \to G" /> にただ 1 通りに延長される。</li>
                    <li>任意の群は自由群の商群であり、自由群の階数は同型不変量である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
