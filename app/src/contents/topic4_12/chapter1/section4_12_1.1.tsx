import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NoetherianConditions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">可換環論は、可換環とその上の加群を、イデアルを手がかりに調べる分野です。整数環や多項式環の性質を、より広い環に広げることから発展し、現在では代数幾何学と整数論の共通の土台になっています。</p>

            <p className="leading-relaxed">一般の環は複雑すぎて、まとまった理論が作れません。そこで何らかの有限性を仮定します。その中で最も基本的で、しかも広い範囲の環が満たすのがネーター性です。</p>

            <p className="leading-relaxed">以下、環はすべて単位元をもつ可換環とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">昇鎖条件・極大条件・有限生成性</h2>

            <p className="leading-relaxed">環論の基礎では、ネーター環をイデアルの有限生成性で定義しました（3-9 環論 の Definition 9.2-1）。これから加群も扱うので、加群の言葉で定義し直します。環は自分自身の上の加群で、その部分加群がイデアルなので、環の場合も含まれます。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (ネーター加群とネーター環)">
                <p><InlineMath math="A" /> 加群 <InlineMath math="M" /> の部分加群の任意の昇鎖 <InlineMath math="M_1 \subset M_2 \subset \cdots" /> が、ある番号から先で一定になるとき、<InlineMath math="M" /> は<b>昇鎖条件（ascending chain condition、ACC）</b>を満たすといい、<InlineMath math="M" /> を<b>ネーター加群（Noetherian module）</b>という。<InlineMath math="A" /> 自身が <InlineMath math="A" /> 加群としてネーター加群であるとき、<InlineMath math="A" /> を<b>ネーター環（Noetherian ring）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (ネーター環とそうでない環)">
                <p>(1) <InlineMath math="\mathbb{Z}" /> はネーター環である。イデアルの昇鎖 <InlineMath math="(a_1) \subset (a_2) \subset \cdots" /> では <InlineMath math="a_{n+1}" /> が <InlineMath math="a_n" /> の約数なので、<InlineMath math="0" /> でない項が現れた後は有限回しか真に大きくなれない。</p>
                <p className="mt-2">(2) 無限変数の多項式環 <InlineMath math="k[x_1, x_2, \ldots]" />（<InlineMath math="k" /> は体）はネーター環でない。<InlineMath math="(x_1) \subset (x_1, x_2) \subset \cdots" /> が停止しないからである。</p>
            </ContentBox>

            <p className="leading-relaxed">部分加群がすべて有限生成という条件は、実際の議論では使いにくいことがあります。同じ条件を、鎖が止まるという形と、極大元があるという形に言い換えます。用途に応じて使い分けます。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (ネーター性の同値条件)">
                <p><InlineMath math="A" /> 加群 <InlineMath math="M" /> について、次の 3 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="M" /> は昇鎖条件を満たす。</p>
                <p className="mt-2">(2) <InlineMath math="M" /> の部分加群の空でない族は、包含関係に関する極大元をもつ。</p>
                <p className="mt-2">(3) <InlineMath math="M" /> の部分加群はすべて有限生成である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)：空でない族 <InlineMath math="\Sigma" /> に極大元がなければ、どの元にも真に大きい元があるので、順に選んで停止しない昇鎖が作れる。</p>
                <p className="mt-2">(2) から (3)：部分加群 <InlineMath math="N" /> の有限生成な部分加群の族に、極大元 <InlineMath math="N_0" /> がある。<InlineMath math="x \in N" /> に対して <InlineMath math="N_0 + A x" /> も有限生成なので、極大性から <InlineMath math="x \in N_0" /> である。よって <InlineMath math="N = N_0" /> は有限生成である。</p>
                <p className="mt-2">(3) から (1)：昇鎖の合併 <InlineMath math="\displaystyle N = \bigcup M_n" /> は部分加群なので、有限個の元で生成される。それらはすべてある <InlineMath math="M_m" /> に入るので、<InlineMath math="n \geq m" /> で <InlineMath math="M_n = M_m" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、ネーター性の基本的な遺伝性が使えるようになります。部分加群と商加群がともにネーター加群であることは、全体がネーター加群であることと同値で（3-9 環論 の Proposition 10.4-2）、ネーター環上の有限生成加群はネーター加群です（3-9 環論 の Theorem 10.4-1）。</p>

            <p className="leading-relaxed">昇鎖条件は、写像の性質にも制約を与えます。有限次元ベクトル空間では、全射な線形変換は単射でした。似たことがネーター加群でも成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (全射自己準同型は単射)">
                <p><InlineMath math="M" /> をネーター <InlineMath math="A" /> 加群、<InlineMath math="f : M \to M" /> を全射な準同型とする。このとき <InlineMath math="f" /> は単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Ker} f \subset \mathrm{Ker} f^2 \subset \cdots" /> は昇鎖なので、ある <InlineMath math="n" /> で <InlineMath math="\mathrm{Ker} f^n = \mathrm{Ker} f^{n+1}" /> となる。<InlineMath math="f(x) = 0" /> とする。<InlineMath math="f^n" /> は全射なので <InlineMath math="x = f^n(y)" /> と書け、<InlineMath math="f^{n+1}(y) = 0" /> である。よって <InlineMath math="y \in \mathrm{Ker} f^n" /> で、<InlineMath math="x = f^n(y) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明では、写像を繰り返したときの核の列が止まることを使いました。この有限性がないと、結論は成り立ちません。無限個の座標をもつ加群で確かめます。</p>

            <ContentBox type="example" title="Example 1.1-2 (ネーター性がない場合の反例)">
                <p><InlineMath math="A = k[x_1, x_2, \ldots]" /> の環準同型 <InlineMath math="x_1 \mapsto 0" />、<InlineMath math="x_{i+1} \mapsto x_i" /> は全射だが単射でない。<InlineMath math="A" /> がネーター環でないことの別の確認にもなる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ネーター帰納法とコーエンの定理</h2>

            <p className="leading-relaxed">極大条件を使うと、「反例があれば、その中に極大な反例がある」という論法が使えます。これを<b>ネーター帰納法</b>とよびます。極大な反例を少し大きくすると反例でなくなることから矛盾を導くので、数学的帰納法の役割を果たします。</p>

            <p className="leading-relaxed">典型的な応用を示します。以下で素イデアルとは、<InlineMath math="A" /> と異なる素イデアルのことです。</p>

            <ContentBox type="theorem" title="Theorem 1.1-2 (素イデアルの積と極小素イデアル)">
                <p><InlineMath math="A" /> をネーター環、<InlineMath math="I \neq A" /> をイデアルとする。</p>
                <p className="mt-2">(1) <InlineMath math="I" /> を含む有限個の素イデアル <InlineMath math="\mathfrak{p}_1, \ldots, \mathfrak{p}_n" /> で、次を満たすものがある。</p>
                <BlockMath math="\mathfrak{p}_1 \mathfrak{p}_2 \cdots \mathfrak{p}_n \subset I" />
                <p className="mt-2">(2) <InlineMath math="I" /> を含む素イデアルのうち極小なものは有限個で、<InlineMath math="I" /> を含むどの素イデアルも、その 1 つを含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 成り立たないイデアルがあれば、その中に極大なもの <InlineMath math="I" /> がある。<InlineMath math="I" /> は素イデアルでないので、<InlineMath math="a b \in I" /> かつ <InlineMath math="a, b \notin I" /> となる <InlineMath math="a, b" /> がある。<InlineMath math="I + (a)" /> と <InlineMath math="I + (b)" /> は <InlineMath math="I" /> より真に大きい。<InlineMath math="I + (a) = A" /> なら <InlineMath math="b \in I" /> となるので、どちらも <InlineMath math="A" /> と異なる。よって両方とも素イデアルの積を含み、その積は <InlineMath math="(I + (a))(I + (b)) \subset I" /> に含まれる。矛盾である。</p>
                <p className="mt-2">(2) <InlineMath math="I" /> を含む素イデアル <InlineMath math="\mathfrak{q}" /> は <InlineMath math="\mathfrak{p}_1 \cdots \mathfrak{p}_n" /> を含むので、ある <InlineMath math="\mathfrak{p}_i" /> を含む。よって極小なものは <InlineMath math="\mathfrak{p}_1, \ldots, \mathfrak{p}_n" /> の中にある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、代数幾何では「図形は有限個の既約成分に分かれる」という主張にあたります。極小な素イデアルの 1 つ 1 つが、成分に対応します。具体的に計算してみます。</p>

            <ContentBox type="example" title="Example 1.1-3 (極小素イデアルの計算)">
                <p><InlineMath math="k[x, y]" /> の <InlineMath math="I = (x y)" /> では、<InlineMath math="(x)" /> と <InlineMath math="(y)" /> が <InlineMath math="I" /> を含む極小素イデアルで、<InlineMath math="(x)(y) = I" /> である。零点集合が 2 本の座標軸に分かれることに対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">ネーター性を確かめるには、すべてのイデアルが有限生成かを調べる必要があるように見えます。実は素イデアルだけで十分です。素イデアルは扱いやすい性質をもつので、これは強力な判定法になります。</p>

            <ContentBox type="theorem" title="Theorem 1.1-3 (コーエンの定理)">
                <p>環 <InlineMath math="A" /> の素イデアルがすべて有限生成ならば、<InlineMath math="A" /> はネーター環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有限生成でないイデアルがあるとする。そのようなイデアルの昇鎖の合併も有限生成でないので、ツォルンの補題により極大なもの <InlineMath math="I" /> がある。<InlineMath math="I" /> が素イデアルでないとし、<InlineMath math="a, b \notin I" />、<InlineMath math="a b \in I" /> とする。</p>
                <p className="mt-2"><InlineMath math="I + (a)" /> は <InlineMath math="I" /> より大きいので有限生成で、生成元を <InlineMath math="i_j + r_j a" />（<InlineMath math="i_j \in I" />）とできる。イデアル <InlineMath math="J = \lbrace r \in A \mid r a \in I \rbrace" /> は <InlineMath math="I" /> と <InlineMath math="b" /> を含むので有限生成である。<InlineMath math="x \in I" /> を <InlineMath math="\displaystyle x = \sum c_j (i_j + r_j a)" /> と書くと <InlineMath math="\displaystyle \big( \sum c_j r_j \big) a = x - \sum c_j i_j \in I" /> なので <InlineMath math="\displaystyle \sum c_j r_j \in J" /> である。よって <InlineMath math="I" /> は <InlineMath math="i_j" /> たちと <InlineMath math="a J" /> で生成され、有限生成となって矛盾する。</p>
                <p className="mt-2">したがって <InlineMath math="I" /> は素イデアルだが、これは仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">コーエンの定理は、次の節でべき級数環のネーター性を示すときに使います。ここでは、ネーター環でない自然な例を見ておきます。解析学に現れる関数の環は、多くの場合ネーター環ではありません。</p>

            <ContentBox type="example" title="Example 1.1-4 (連続関数環)">
                <p>閉区間 <InlineMath math="[0, 1]" /> 上の実数値連続関数の環で、<InlineMath math="[0, 1/n]" /> で <InlineMath math="0" /> になる関数の全体を <InlineMath math="I_n" /> とする。<InlineMath math="I_1 \subset I_2 \subset \cdots" /> は真の昇鎖なので、この環はネーター環でない。</p>
            </ContentBox>

            <p className="leading-relaxed">ネーター性は、この後のほぼすべての章の前提になります。名前の由来となった数学者にも触れておきます。</p>

            <ContentBox type="remark" title="ネーターという名前">
                <p>昇鎖条件を理論の中心に据えたのは、エミー・ネーターの 1921 年の論文です。整数の素因数分解を一般化する問題が、この条件だけから解決できることを示しました。第3章の準素イデアル分解がその内容です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ネーター性を 3 つの形で述べ、その基本的な帰結を確かめました。次の節では、多項式環やべき級数環にネーター性が受け継がれることを調べます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ネーター性は、昇鎖条件、極大条件、部分加群の有限生成性のどれでも定義できる。</li>
                    <li>ネーター環のイデアルは素イデアルの積を含み、極小素イデアルは有限個である。</li>
                    <li>すべての素イデアルが有限生成なら、ネーター環である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
