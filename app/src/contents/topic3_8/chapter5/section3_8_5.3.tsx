import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function ToddCoxeter() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §5.2 では、表示された群の位数を、関係式を手で変形して上から評価しました。生成元や関係式が増えるとこの作業は難しくなります。トッド＝コクセター法は、部分群 <InlineMath math="H" /> の右剰余類に番号を付け、生成元の作用を表に書き込んでいくことで、指数 <InlineMath math="[G : H]" /> を機械的に求める方法です。この節では、表の意味と方法の正当性を説明し、具体例で表を完成させます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余類表</h2>

            <p className="leading-relaxed">
                以下、<InlineMath math="G = \langle S \mid R \rangle" />（<InlineMath math="S" /> と <InlineMath math="R" /> は有限集合）とし、<InlineMath math="H" /> を語 <InlineMath math="h_1, \ldots, h_m" /> が生成する部分群とします。<InlineMath math="G" /> は右剰余類全体 <InlineMath math="H \backslash G = \{Hg \mid g \in G\}" /> に右からの積 <InlineMath math="Hg \cdot x = Hgx" /> で作用します。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (剰余類表)">
                <p>右剰余類のいくつかに番号 <InlineMath math="1, 2, \ldots, k" /> を付け、番号 1 を <InlineMath math="H" /> 自身とする。番号 <InlineMath math="i" /> の剰余類に生成元 <InlineMath math="x \in S" /> を右からかけた剰余類の番号 <InlineMath math="i \cdot x" /> を、行 <InlineMath math="i" />・列 <InlineMath math="x" /> に記入した表を剰余類表（coset table）という。語 <InlineMath math="w = x_1 \cdots x_l" /> について、行 <InlineMath math="i" /> から列 <InlineMath math="x_1, \ldots, x_l" /> を順にたどった行を <InlineMath math="i \cdot w" /> と書く（<InlineMath math="x^{-1}" /> は列 <InlineMath math="x" /> を逆向きにたどる）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (巡回群の剰余類表)">
                <p><InlineMath math="G = \langle a \mid a^6 \rangle" />、<InlineMath math="H = \langle a^2 \rangle" /> とする。行 1 を <InlineMath math="H" /> とし、新しい剰余類 <InlineMath math="Ha" /> を行 2 として <InlineMath math="1 \cdot a = 2" /> と記入する。<InlineMath math="a^2 \in H" /> なので <InlineMath math="Ha \cdot a = Ha^2 = H" />、すなわち <InlineMath math="2 \cdot a = 1" /> である。表は 2 行で完成する。</p>
                <table>
                    <thead>
                        <tr><th>行</th><th><InlineMath math="a" /></th></tr>
                    </thead>
                    <tbody>
                        <tr><td>1</td><td>2</td></tr>
                        <tr><td>2</td><td>1</td></tr>
                    </tbody>
                </table>
                <p>どの行から関係子 <InlineMath math="a^6" /> をたどっても元の行に戻り、<InlineMath math="H" /> の生成元 <InlineMath math="a^2" /> は行 1 を固定する。指数は <InlineMath math="[G : H] = 2" /> であり、実際 <InlineMath math="|G| = 6" />、<InlineMath math="|H| = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                表がいつ「完成」したといえるか、そしてそのとき行数が本当に指数に等しいかを定理として述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (トッド＝コクセター法の正当性)">
                <p>各行 <InlineMath math="i" /> に語 <InlineMath math="w_i" />（<InlineMath math="w_1" /> は空語）が対応し、行 <InlineMath math="i" /> が剰余類 <InlineMath math="Hw_i" /> を表す <InlineMath math="k" /> 行の剰余類表が、次を満たすとする。</p>
                <p>(1) 各 <InlineMath math="x \in S" /> について、<InlineMath math="i \mapsto i \cdot x" /> はすべての行で定義された <InlineMath math="\{1, \ldots, k\}" /> の置換である。</p>
                <p>(2) 各記入 <InlineMath math="i \cdot x = j" /> は、<InlineMath math="G" /> の関係式から導かれた正しい等式 <InlineMath math="Hw_ix = Hw_j" /> である。</p>
                <p>(3) 各 <InlineMath math="i \geq 2" /> について、<InlineMath math="1 \cdot w_i = i" /> である。</p>
                <p>(4) 各関係子 <InlineMath math="r \in R" /> と各行 <InlineMath math="i" /> について <InlineMath math="i \cdot r = i" /> であり、各 <InlineMath math="h_l" /> について <InlineMath math="1 \cdot h_l = 1" /> である。</p>
                <p>このとき <InlineMath math="[G : H] = k" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[G : H] \leq k" /> を示す。剰余類の集合 <InlineMath math="C = \{Hw_1, \ldots, Hw_k\}" /> は、(1)(2) より各 <InlineMath math="x \in S" /> の右からの積で閉じている。<InlineMath math="x" /> の積は有限集合 <InlineMath math="C" /> の上で全射なので全単射であり、<InlineMath math="x^{-1}" /> の積でも閉じている。<InlineMath math="G" /> の任意の元は <InlineMath math="S \cup S^{-1}" /> の元の積なので、<InlineMath math="H = Hw_1 \in C" /> から任意の <InlineMath math="Hg" /> が <InlineMath math="C" /> に属する。よって右剰余類は高々 <InlineMath math="k" /> 個である。</p>
                <p className="mt-4"><InlineMath math="[G : H] \geq k" /> を示す。(1) の置換を <InlineMath math="\sigma_x" /> とする。(4) より、置換 <InlineMath math="\sigma_x" /> たちは（置換の積を左から右へ施す順に読めば）関係子を満たすので、フォン・ディックの定理（Theorem 5.2-1）より <InlineMath math="G" /> は <InlineMath math="\{1, \ldots, k\}" /> に右から作用し、<InlineMath math="i \cdot w" /> はこの作用で与えられる。(3) より作用は推移的で、(4) より <InlineMath math="H" /> の生成元は行 1 を固定するので、行 1 の固定部分群 <InlineMath math="G_1" /> は <InlineMath math="H" /> を含む。軌道・固定部分群定理（Theorem 1.4-1）より</p>
                <BlockMath math="k = [G : G_1] \leq [G : H]" />
                <p>である。以上より <InlineMath math="[G : H] = k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                実際の計算では、行 1 から新しい剰余類を次々に定義し、関係子を各行からたどったときに 1 か所だけ空欄が残る場合に、その空欄を推論で埋めます（関係子 <InlineMath math="r" /> について <InlineMath math="Hw_ir = Hw_i" /> が成り立つことを使います）。こうして得た記入は (2) を満たします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算例</h2>

            <p className="leading-relaxed">
                3 つの関係子をもつ群で、表を実際に完成させます。右からの作用なので、語 <InlineMath math="ab" /> は列 <InlineMath math="a" />、列 <InlineMath math="b" /> の順にたどります。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (剰余類表の完成)">
                <p><InlineMath math="G = \langle a, b \mid a^2, b^3, (ab)^3 \rangle" />、<InlineMath math="H = \langle b \rangle" /> とする。</p>
                <p>(i) <InlineMath math="b \in H" /> より <InlineMath math="1 \cdot b = 1" /> である。</p>
                <p>(ii) 行 2 を <InlineMath math="Ha" />（<InlineMath math="w_2 = a" />）とし、<InlineMath math="1 \cdot a = 2" /> とする。関係子 <InlineMath math="a^2" /> より <InlineMath math="2 \cdot a = 1" /> である。</p>
                <p>(iii) 行 3 を <InlineMath math="Hab" />（<InlineMath math="w_3 = ab" />）として <InlineMath math="2 \cdot b = 3" />、行 4 を <InlineMath math="Haba" />（<InlineMath math="w_4 = aba" />）として <InlineMath math="3 \cdot a = 4" /> とする。<InlineMath math="a^2" /> より <InlineMath math="4 \cdot a = 3" /> である。</p>
                <p>(iv) 関係子 <InlineMath math="(ab)^3 = ababab" /> を行 1 からたどると、<InlineMath math="1 \xrightarrow{a} 2 \xrightarrow{b} 3 \xrightarrow{a} 4 \xrightarrow{b} \ ? \xrightarrow{a} \ ? \xrightarrow{b} 1" /> となる。最後の <InlineMath math="b" /> で 1 に戻るのは行 1 だけ（<InlineMath math="1 \cdot b = 1" />）であり、<InlineMath math="a" /> で行 1 に移るのは行 2 だけなので、<InlineMath math="4 \cdot b = 2" /> と推論できる。</p>
                <p>(v) 関係子 <InlineMath math="b^3" /> を行 2 からたどると <InlineMath math="2 \xrightarrow{b} 3 \xrightarrow{b} \ ? \xrightarrow{b} 2" /> であり、<InlineMath math="b" /> で行 2 に移るのは行 4 なので、<InlineMath math="3 \cdot b = 4" /> である。</p>
                <p>これで表は完成する。</p>
                <table>
                    <thead>
                        <tr><th>行</th><th>代表元</th><th><InlineMath math="a" /></th><th><InlineMath math="b" /></th></tr>
                    </thead>
                    <tbody>
                        <tr><td>1</td><td><InlineMath math="H" /></td><td>2</td><td>1</td></tr>
                        <tr><td>2</td><td><InlineMath math="Ha" /></td><td>1</td><td>3</td></tr>
                        <tr><td>3</td><td><InlineMath math="Hab" /></td><td>4</td><td>4</td></tr>
                        <tr><td>4</td><td><InlineMath math="Haba" /></td><td>3</td><td>2</td></tr>
                    </tbody>
                </table>
                <p><InlineMath math="a" /> は置換 <InlineMath math="(1\,2)(3\,4)" />、<InlineMath math="b" /> は置換 <InlineMath math="(2\,3\,4)" /> として働く。各行から <InlineMath math="a^2" />、<InlineMath math="b^3" />、<InlineMath math="(ab)^3" /> をたどると元の行に戻ることが確かめられ（たとえば行 3 から <InlineMath math="(ab)^3" /> は <InlineMath math="3 \to 4 \to 2 \to 1 \to 1 \to 2 \to 3" />）、<InlineMath math="b" /> は行 1 を固定する。Theorem 5.3-1 より <InlineMath math="[G : H] = 4" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>剰余類表のグラフ。<InlineMath math="a" /> は <InlineMath math="(1\,2)(3\,4)" />、<InlineMath math="b" /> は <InlineMath math="(2\,3\,4)" /> として 4 つの剰余類 <InlineMath math="H,Ha,Hab,Haba" /> に作用する。</>}>
                <Fig5_3_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、この表示で定まる群が <InlineMath math="A_4" /> であることを調べます。</p>

            <ContentBox type="example" title={<span>Example 5.3-3 (<InlineMath math="A_4" /> の表示)</span>}>
                <p>Example 5.3-2 の <InlineMath math="G" /> で、<InlineMath math="H = \langle b \rangle" /> は <InlineMath math="b^3 = e" /> より位数 3 以下なので、<InlineMath math="|G| = 4|H| \leq 12" /> である。一方、<InlineMath math="A_4" /> の元 <InlineMath math="\alpha = (1\,2)(3\,4)" />、<InlineMath math="\beta = (1\,2\,3)" /> について、<InlineMath math="\alpha^2 = e" />、<InlineMath math="\beta^3 = e" /> であり、<InlineMath math="\alpha\beta" /> は（右を先に施して）<InlineMath math="(2\,4\,3)" /> となり位数 3 である。<InlineMath math="\alpha, \beta" /> が生成する部分群は位数 2 と 3 の元を含むので位数は 6 の倍数であり、<InlineMath math="A_4" /> は位数 6 の部分群をもたない（2-8 群論I の Proposition 7.2-3）ので <InlineMath math="A_4" /> 全体である。フォン・ディックの定理より全射 <InlineMath math="G \to A_4" /> があり、<InlineMath math="|G| \geq 12" /> である。よって</p>
                <BlockMath math="\langle a, b \mid a^2, b^3, (ab)^3 \rangle \cong A_4" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここでは小さな例を手で計算しましたが、この方法の真価は計算機で実行したときに発揮されます。
            </p>

            <ContentBox type="remark" title="剰余類の数え上げと計算機">
                <p>トッドとコクセターは 1936 年にこの方法を発表しました。行の定義の順序や推論の進め方には多くの工夫があり、現在では計算機代数システムで、数百万行の表を扱う「剰余類の数え上げ」として実装されています。<InlineMath math="[G : H]" /> が有限なら手続きは必ず停止しますが、無限なら停止しません。停止するかどうかを事前に判定する一般的な方法はなく、これは §5.2 の Remark で触れた語の問題の難しさと関係しています。計算機による群の計算は計算代数で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「トッド＝コクセター法」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「自由群の部分群」を扱います。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>剰余類表は、部分群 <InlineMath math="H" /> の右剰余類に番号を付け、生成元の右からの作用を記入した表である。</li>
                    <li>関係子と <InlineMath math="H" /> の生成元についての条件を満たす完成した <InlineMath math="k" /> 行の表が得られれば、<InlineMath math="[G : H] = k" /> である。</li>
                    <li><InlineMath math="\langle a, b \mid a^2, b^3, (ab)^3 \rangle" /> では <InlineMath math="[G : \langle b \rangle] = 4" /> であり、この群は <InlineMath math="A_4" /> と同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
