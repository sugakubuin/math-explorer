import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_2_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で定義したクリフォード代数について、この節ではその大きさを完全に決定します。結論は、外積代数とまったく同じで、次元は <InlineMath math="2^n" /> です。二次形式が退化していても、零であっても、次元は変わりません。</p>

            <p className="leading-relaxed">証明は二つの段階に分かれます。まず、基本関係式を使って積を並べ替え、順序付きの単項式が全体を張ることを示します。これは簡単です。難しいのは一次独立性です。関係式から思わぬ等式が導かれて、単項式がつぶれてしまわないことを示さなければなりません。そのためには、クリフォード代数が実際に作用する空間を作るのが確実です。その空間には、外積代数を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">張ることと一次独立性</h2>

            <p className="leading-relaxed">以下、<InlineMath math="e_1, \ldots, e_n" /> を <InlineMath math="V" /> の直交基底とし、<InlineMath math="a_i = q(e_i)" /> とおきます。基本関係式から、<InlineMath math="e_i^2 = a_i" /> と <InlineMath math="e_i e_j = -e_j e_i" />（<InlineMath math="i \neq j" />）が成り立ちます。添字の集合 <InlineMath math="I = \{ i_1 < \cdots < i_k \}" /> に対し、<InlineMath math="e_I = e_{i_1} \cdots e_{i_k}" />、<InlineMath math="e_{\emptyset} = 1" /> と書きます。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (順序付きの積が張ること)">
                <p><InlineMath math="2^n" /> 個の元 <InlineMath math="e_I" />（<InlineMath math="I \subset \{1, \ldots, n\}" />）は、<InlineMath math="\mathrm{Cl}(V, q)" /> をベクトル空間として張る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Cl}(V, q)" /> は <InlineMath math="e_i" /> たちの積（単語）で張られる。隣り合う <InlineMath math="e_j e_i" />（<InlineMath math="j > i" />）は <InlineMath math="-e_i e_j" /> に取り替えられ、<InlineMath math="e_i e_i" /> はスカラー <InlineMath math="a_i" /> に取り替えられて長さが <InlineMath math="2" /> 短くなる。長さと、順序が逆になっている対の個数に関する帰納法により、任意の単語は <InlineMath math="e_I" /> のスカラー倍になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">外積代数への作用</h2>

            <p className="leading-relaxed">一次独立性のために、外積代数 <InlineMath math="\Lambda(V)" /> の上の二種類の線形写像を用意します。一つは <InlineMath math="v" /> を左から掛ける写像 <InlineMath math="\varepsilon_v(\omega) = v \wedge \omega" /> です。もう一つは、<InlineMath math="B" /> を使ってベクトルを一つ取り除く<b>内部積</b>（interior product）で、次の式で与えます。</p>

            <BlockMath math="\begin{aligned} &\iota_v (v_1 \wedge \cdots \wedge v_k) = \sum_{j=1}^{k} (-1)^{j-1} \\ &\quad \times B(v, v_j) \, v_1 \wedge \cdots \widehat{v_j} \cdots \wedge v_k \end{aligned}" />

            <p className="leading-relaxed">ここで <InlineMath math="\widehat{v_j}" /> は、<InlineMath math="v_j" /> を取り除くことを表します。右辺は <InlineMath math="v_1, \ldots, v_k" /> について交代的です。実際、<InlineMath math="v_i = v_j" /> のとき、残る二つの項は符号が逆で打ち消し合います。したがって外積空間の普遍性により、<InlineMath math="\iota_v" /> は定義されます。</p>

            <ContentBox type="lemma" title="Lemma 2.3-2 (内部積と外積の関係)">
                <p><InlineMath math="v, w \in V" /> について、<InlineMath math="\varepsilon_v^2 = 0" />、<InlineMath math="\iota_v^2 = 0" /> であり、</p>
                <BlockMath math="\iota_v \varepsilon_w + \varepsilon_w \iota_v = B(v, w) \, \mathrm{id}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon_v^2 = 0" /> は <InlineMath math="v \wedge v = 0" /> から従う。<InlineMath math="\iota_v^2" /> を <InlineMath math="v_1 \wedge \cdots \wedge v_k" /> に作用させると、二つの因子 <InlineMath math="v_i, v_j" /> を取り除く項が、取り除く順序の違いで2回現れ、符号が逆なので打ち消し合う。</p>
                <p className="mt-2">最後の式は、<InlineMath math="\iota_v(w \wedge \omega)" /> で、最初の因子 <InlineMath math="w" /> を取り除く項を分けると</p>
                <BlockMath math="\iota_v (w \wedge \omega) = B(v, w) \omega - w \wedge \iota_v \omega" />
                <p className="mt-2">となることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">準備ができました。二つの写像の和が、クリフォード代数の関係式を満たします。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (クリフォード代数の基底と次元)">
                <p><InlineMath math="e_I" />（<InlineMath math="I \subset \{1, \ldots, n\}" />）は <InlineMath math="\mathrm{Cl}(V, q)" /> の基底である。したがって</p>
                <BlockMath math="\dim \mathrm{Cl}(V, q) = 2^n" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c_v = \varepsilon_v + \iota_v \in \mathrm{End}(\Lambda V)" /> とおくと、補題から</p>
                <BlockMath math="c_v^2 = \varepsilon_v \iota_v + \iota_v \varepsilon_v = q(v) \, \mathrm{id}" />
                <p className="mt-2">である。普遍性により、<InlineMath math="v \mapsto c_v" /> は代数準同型 <InlineMath math="\rho : \mathrm{Cl}(V, q) \to \mathrm{End}(\Lambda V)" /> に延長される。</p>
                <p className="mt-2">線形写像 <InlineMath math="x \mapsto \rho(x)(1)" /> を考える。<InlineMath math="i" /> が <InlineMath math="J" /> のどの添字よりも小さいとき、直交性から <InlineMath math="\iota_{e_i}(e_J) = 0" /> なので、<InlineMath math="c_{e_i}" /> は <InlineMath math="e_J" /> に <InlineMath math="e_i" /> を左から掛ける。帰納的に、<InlineMath math="e_I" /> の像は外積 <InlineMath math="e_{i_1} \wedge \cdots \wedge e_{i_k}" /> である。これらは <InlineMath math="\Lambda(V)" /> の基底だから、<InlineMath math="e_I" /> は一次独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明から、次の二つの事実が取り出せます。一つは、前の節で保留にした単射性です。</p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (ベクトルの埋め込みと偶部分の次元)">
                <p>自然な写像 <InlineMath math="V \to \mathrm{Cl}(V, q)" /> は単射である。また <InlineMath math="n \geq 1" /> ならば <InlineMath math="\dim \mathrm{Cl}^0 = \dim \mathrm{Cl}^1 = 2^{n-1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e_1, \ldots, e_n" /> の像は基底の一部なので、単射である。<InlineMath math="\mathrm{Cl}^0" /> は <InlineMath math="|I|" /> が偶数の <InlineMath math="e_I" /> を、<InlineMath math="\mathrm{Cl}^1" /> は奇数の <InlineMath math="e_I" /> を基底にもつ。偶数個の部分集合と奇数個の部分集合は、どちらも <InlineMath math="2^{n-1}" /> 個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">基底が分かったので、積の計算は関係式に従って機械的にできます。</p>

            <ContentBox type="example" title="Example 2.3-1 (3次元の基底と積の計算)">
                <p><InlineMath math="n = 3" /> のとき、基底は</p>
                <BlockMath math="\begin{aligned} &1, \ e_1, \ e_2, \ e_3, \\ &e_1 e_2, \ e_1 e_3, \ e_2 e_3, \ e_1 e_2 e_3 \end{aligned}" />
                <p className="mt-2">の8個である。たとえば</p>
                <BlockMath math="(e_1 e_2)^2 = -e_1 e_1 e_2 e_2 = -a_1 a_2" />
                <p className="mt-2">となる。<InlineMath math="a_1 = a_2 = 1" /> ならば、<InlineMath math="e_1 e_2" /> は2乗が <InlineMath math="-1" /> の元である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例の <InlineMath math="e_1 e_2" /> は、次の節で四元数や回転が現れる理由を先取りしています。最後に、証明の方法を振り返っておきます。</p>

            <ContentBox type="remark" title="作用を作るという証明の方法">
                <p>関係式で定義された代数の一次独立性は、定義だけを眺めていても示せません。ここで使ったように、その代数が作用する具体的な空間を作り、元を作用させた結果を比べるのが標準的な方法です。第4章で扱う普遍包絡代数でも、同じ種類の問題が現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、低い次元のクリフォード代数が、よく知られた代数に一致することを確かめます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>直交基底の順序付きの積 <InlineMath math="e_I" /> が <InlineMath math="\mathrm{Cl}(V, q)" /> の基底になる。</li>
                    <li><InlineMath math="\dim \mathrm{Cl}(V, q) = 2^n" /> は、二次形式の形によらない。</li>
                    <li>一次独立性は、<InlineMath math="\Lambda(V)" /> への作用 <InlineMath math="v \mapsto \varepsilon_v + \iota_v" /> を使って示す。</li>
                    <li><InlineMath math="V" /> はクリフォード代数に埋め込まれ、偶部分の次元は <InlineMath math="2^{n-1}" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
