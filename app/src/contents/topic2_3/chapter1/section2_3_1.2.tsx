import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1 } from '../figures/Figures';

export default function DedekindCutsAndRealNumbers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                ドイツの数学者リヒャルト・デデキント（Richard Dedekind）は、1872年に出版した『連続性と無理数』の中で、信じられないほど巧妙でアイディアあふれる実数の構成方法を発表しました。
                彼は、有理数の直線を刃物で「プチッ」と2つに切断したときの、その<strong>「切り口」そのものを新しい数（実数）として定義する</strong>という手法をとりました。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">デデキント切断と実数の定義</h2>

            <p>
                「切断」という数学的対象を厳密に定義し、それを用いて実数を構成します。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (デデキント切断)">
                <p>
                    有理数全体の集合 <InlineMath math="\mathbb{Q}" /> を、次の条件(1)〜(3)を満たすような2つの空でない部分集合 <InlineMath math="A" /> と <InlineMath math="B" /> の組 <InlineMath math="(A, B)" /> に分割したものを、<InlineMath math="\mathbb{Q}" /> の<strong>デデキント切断</strong>（Dedekind cut）または単に<strong>切断</strong>と呼ぶ。
                </p>
                <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md mt-2 space-y-2">
                    <p><strong>(1) 分割性:</strong> <InlineMath math="\mathbb{Q} = A \cup B" /> であり、<InlineMath math="A \cap B = \emptyset" />（空集合）、かつ <InlineMath math="A \neq \emptyset, B \neq \emptyset" />。</p>
                    <p><strong>(2) 順序性:</strong> 任意の <InlineMath math="a \in A" /> と <InlineMath math="b \in B" /> に対して、必ず <InlineMath math="a < b" /> が成り立つ。（すなわち、<InlineMath math="A" /> は左側、<InlineMath math="B" /> は右側に完全に分かれている）</p>
                    <p><strong>(3) 最大元の非存在:</strong> 下組（左側の集合）<InlineMath math="A" /> は最大元を持たない。（※これは便宜的な制約であり、上組 <InlineMath math="B" /> が最小元を持たないとしてもよい）</p>
                </div>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (有理数に対応する切断)">
                <p>有理数 <InlineMath math="2" /> における切り口を考える。</p>
                <BlockMath math="A = \{x \in \mathbb{Q} \mid x < 2\}, \quad B = \{x \in \mathbb{Q} \mid x \ge 2\}" />
                <p className="mt-2"><InlineMath math="A" /> は空でなく、<InlineMath math="B" /> も空でない（<InlineMath math="1 \in A" />、<InlineMath math="2 \in B" />）。<InlineMath math="a \in A" /> ならば <InlineMath math="a < \dfrac{a + 2}{2} < 2" /> であるから、<InlineMath math="\dfrac{a+2}{2} \in A" /> は <InlineMath math="a" /> より大きく、<InlineMath math="A" /> に最大元は存在しない。また、<InlineMath math="B" /> は最小元 <InlineMath math="2" /> を持つ。したがって <InlineMath math="(A, B)" /> は切断であり、有理数 <InlineMath math="2" /> に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例を踏まえて、次の定義を述べます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (デデキント切断による実数の定義)">
                <p>
                    有理数体 <InlineMath math="\mathbb{Q}" /> のデデキント切断 <InlineMath math="(A, B)" /> の全体を考え、その切断の一つ一つを「<strong>実数（Real number）</strong>」と定義し、すべての実数の集合を <InlineMath math="\mathbb{R}" /> と書く。
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                    <li><InlineMath math="B" /> が最小元 <InlineMath math="r" /> を持つ切断は、有理数 <InlineMath math="r" /> と同一視する。</li>
                    <li><InlineMath math="A" /> に最大元がなく、<InlineMath math="B" /> にも最小元がない切断を、<strong>無理数（Irrational number）</strong>と呼ぶ。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-2 (<InlineMath math="\sqrt{2}" /> に対応する切断)</span>}>
                <p>次の2つの有理数の集合を考える。</p>
                <BlockMath math="\begin{aligned} A &= \{x \in \mathbb{Q} \mid x \le 0 \ \text{または}\ x^2 < 2\}, \\ B &= \{x \in \mathbb{Q} \mid x > 0 \ \text{かつ}\ x^2 > 2\} \end{aligned}" />
                <p className="mt-2">Theorem 1.1-1 により <InlineMath math="x^2 = 2" /> をみたす有理数はないので、<InlineMath math="A \cup B = \mathbb{Q}" /> かつ <InlineMath math="A \cap B = \emptyset" /> である。<InlineMath math="a \in A" />、<InlineMath math="b \in B" /> とすると、<InlineMath math="a \le 0" /> ならば <InlineMath math="a < b" /> であり、<InlineMath math="a > 0" /> ならば <InlineMath math="a^2 < 2 < b^2" /> より <InlineMath math="a < b" /> である。</p>
                <p className="mt-2"><InlineMath math="A" /> に最大元がないことを確かめる。<InlineMath math="a \in A" /> が <InlineMath math="a > 0" /> のとき、<InlineMath math="a' = \dfrac{2a + 2}{a + 2}" /> とおくと、Proposition 1.1-1 の証明の計算により <InlineMath math="a' > a" /> かつ <InlineMath math="a'^2 - 2 = \dfrac{2(a^2 - 2)}{(a + 2)^2} < 0" /> であるから、<InlineMath math="a' \in A" /> は <InlineMath math="a" /> より大きい。<InlineMath math="B" /> についても、<InlineMath math="b \in B" /> に対して <InlineMath math="b' = \dfrac{2b + 2}{b + 2}" /> は <InlineMath math="b" /> より小さく、<InlineMath math="b'^2 > 2" /> であるから <InlineMath math="b' \in B" /> となり、<InlineMath math="B" /> に最小元はない。したがって <InlineMath math="(A, B)" /> は有理数に対応しない切断であり、これを実数としての「<InlineMath math="\sqrt{2}" />」と呼ぶ。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<><InlineMath math="\sqrt{2}" /> に対応する切断。有理数全体が、下組 <InlineMath math="L" /> と上組 <InlineMath math="R" /> に分かれる。</>}>
                <Fig1_2_1 />
            </Figure>

            <p className="leading-relaxed">切断の大小関係を確かめます。</p>

            <ContentBox type="example" title="Example 1.2-3 (切断の大小関係の確認)">
                <p>実数 <InlineMath math="1" />、<InlineMath math="\sqrt{2}" />、<InlineMath math="2" /> に対応する切断の下組を <InlineMath math="A_1 = \{q \mid q < 1\}" />、</p>
                <BlockMath math="A_{\sqrt{2}} = \{q \mid q \le 0 \ \text{または}\ q^2 < 2\}" />
                <p className="mt-2"><InlineMath math="A_2 = \{q \mid q < 2\}" /> とする。<InlineMath math="q < 1" /> ならば <InlineMath math="q \le 0" /> であるか <InlineMath math="0 < q < 1" /> より <InlineMath math="q^2 < 1 < 2" /> であるから、<InlineMath math="A_1 \subseteq A_{\sqrt{2}}" /> であり、<InlineMath math="1 \in A_{\sqrt{2}} \setminus A_1" /> より包含は真である。同様に、<InlineMath math="q^2 < 2" /> ならば <InlineMath math="q < 2" /> であるから <InlineMath math="A_{\sqrt{2}} \subseteq A_2" /> であり、<InlineMath math="\dfrac{3}{2} \in A_2 \setminus A_{\sqrt{2}}" />（<InlineMath math="\left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4} > 2" />）より包含は真である。よって <InlineMath math="1 < \sqrt{2} < 2" /> となる。</p>
            </ContentBox>

            <p>
                この驚くべき定義によって、有理数の全ての穴（例えば <InlineMath math="\sqrt{2}" /> や <InlineMath math="\pi" /> の場所）に「切断」というラベルが貼られ、穴が完全に塞がれました！
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実数体の公理の充足と完備性</h2>

            <p>
                「切断が数である」と定義した以上、それがただの集合ではなく「数」として機能すること（順序体の公理を満たすこと）を証明しなければなりません。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (切断の順序は全順序である)">
                <p>任意の2つの実数（切断）<InlineMath math="x = (A_x, B_x)" />、<InlineMath math="y = (A_y, B_y)" /> に対して、下組の包含関係</p>
                <BlockMath math="A_x \subseteq A_y \quad \text{または} \quad A_y \subseteq A_x" />
                <p className="mt-2">のいずれかが成り立つ。<InlineMath math="x < y" /> を <InlineMath math="A_x \subsetneq A_y" /> で定めると、<InlineMath math="x < y" />、<InlineMath math="x = y" />、<InlineMath math="y < x" /> のちょうど1つが成り立つ（全順序）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_x \not\subseteq A_y" /> かつ <InlineMath math="A_y \not\subseteq A_x" /> と仮定して矛盾を導く。<InlineMath math="p \in A_x \setminus A_y" />、<InlineMath math="r \in A_y \setminus A_x" /> をとる。<InlineMath math="p \notin A_y" /> より <InlineMath math="p \in B_y" /> であり、条件(2)により任意の <InlineMath math="a \in A_y" /> について <InlineMath math="a < p" /> であるから、<InlineMath math="r < p" /> となる。一方、<InlineMath math="r \notin A_x" /> より <InlineMath math="r \in B_x" /> であり、<InlineMath math="p \in A_x" /> と条件(2)から <InlineMath math="p < r" /> となる。これは <InlineMath math="r < p" /> に矛盾する。よって <InlineMath math="A_x \subseteq A_y" /> または <InlineMath math="A_y \subseteq A_x" /> が成り立つ。</p>
                <p className="mt-2">したがって <InlineMath math="A_x \subsetneq A_y" />、<InlineMath math="A_x = A_y" />、<InlineMath math="A_y \subsetneq A_x" /> のちょうど1つが成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                次に、実数の和と積を定義します。有理数の足し算・掛け算を、切断の下組の元の足し算・掛け算によって写し取ります。
            </p>

            <ContentBox type="definition" title="Definition 1.2-3 (切断の加法・乗法)">
                <p>実数 <InlineMath math="x, y" /> の和を、下組が <InlineMath math="A_{x+y} = \{a + b \mid a \in A_x,\ b \in A_y\}" /> である切断として定める。<InlineMath math="x" /> の符号を反転した <InlineMath math="-x" /> は、下組が</p>
                <BlockMath math="\{-b \mid b \in B_x,\ b \text{ は } B_x \text{ の最小元でない}\}" />
                <p className="mt-2">である切断として定める。<InlineMath math="x, y > 0" /> のときの積は、下組が</p>
                <BlockMath math="A_{xy} = \{q \in \mathbb{Q} \mid q \le 0\} \cup \{ab \mid a \in A_x,\ b \in A_y,\ a, b > 0\}" />
                <p className="mt-2">である切断として定め、一般の符号については <InlineMath math="(-x)y = -(xy)" /> などの符号則によって拡張する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (有理数に対応する切断の和)">
                <p><InlineMath math="1" /> と <InlineMath math="2" /> に対応する切断の下組を <InlineMath math="A_1 = \{q \mid q < 1\}" />、<InlineMath math="A_2 = \{q \mid q < 2\}" /> とする。<InlineMath math="p \in A_1" />、<InlineMath math="q \in A_2" /> ならば <InlineMath math="p + q < 3" /> であるから <InlineMath math="A_{1+2} \subseteq \{s \mid s < 3\}" /> である。逆に <InlineMath math="s < 3" /> とし、<InlineMath math="\varepsilon = 3 - s > 0" /> に対して <InlineMath math="p = 1 - \varepsilon/2 \in A_1" />、<InlineMath math="q = 2 - \varepsilon/2 \in A_2" /> をとると <InlineMath math="p + q = 3 - \varepsilon = s" /> となる。よって <InlineMath math="A_{1+2} = \{s \mid s < 3\}" /> であり、<InlineMath math="1 + 2 = 3" /> が確認できる。</p>
            </ContentBox>

            <p>
                切断全体がこれらの演算に関して体となり、順序と整合することを確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (切断全体は順序体をなす)">
                <p>実数（切断）の全体 <InlineMath math="\mathbb{R}" /> は、加法・乗法および順序 <InlineMath math="<" /> に関して順序体をなす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>加法の単位元が、有理数 <InlineMath math="0" /> に対応する切断 <InlineMath math="0^*" />（下組は <InlineMath math="\{q \mid q < 0\}" />）であることを示す。<InlineMath math="a \in A_x" />、<InlineMath math="q < 0" /> ならば <InlineMath math="a + q < a" /> であり、<InlineMath math="A_x" /> は下に閉じているので <InlineMath math="a + q \in A_x" /> である。逆に <InlineMath math="a \in A_x" /> とすると、<InlineMath math="A_x" /> に最大元はないので <InlineMath math="a < a'" /> となる <InlineMath math="a' \in A_x" /> があり、<InlineMath math="a = a' + (a - a')" /> と書ける（<InlineMath math="a - a' < 0" />）。よって <InlineMath math="A_x + A_{0^*} = A_x" /> である。</p>
                <p className="mt-2"><InlineMath math="-x" /> が <InlineMath math="x" /> の加法の逆元であることを示す。<InlineMath math="a \in A_x" />、<InlineMath math="b \in B_x" /> について <InlineMath math="a < b" /> であるから、<InlineMath math="a + (-b) < 0" /> である。逆に <InlineMath math="s < 0" /> とし、<InlineMath math="\varepsilon = -s" /> とおく。固定した <InlineMath math="a_0 \in A_x" /> から <InlineMath math="a_0 + k\varepsilon/2" /> (<InlineMath math="k = 0, 1, 2, \dots" />) を考えると、アルキメデスの原理（Theorem 2.4-1）により、いずれは <InlineMath math="B_x" /> の元になる。<InlineMath math="a = a_0 + k\varepsilon/2 \in A_x" />、<InlineMath math="a + \varepsilon/2 \in B_x" /> となる最初の <InlineMath math="k" /> をとると、<InlineMath math="b = a + \varepsilon" /> は <InlineMath math="B_x" /> の元であり、それより小さい元 <InlineMath math="a + \varepsilon/2 \in B_x" /> があるので最小元でない。このとき <InlineMath math="a + (-b) = -\varepsilon = s" /> である。よって <InlineMath math="x + (-x) = 0^*" /> である。</p>
                <p className="mt-2">乗法の逆元は、<InlineMath math="x > 0" /> に対して</p>
                <BlockMath math="\{q \mid q \le 0\} \cup \{1/b \mid b \in B_x,\ b \text{ は最小元でない}\}" />
                <p className="mt-2">の補集合の形の下組で与えられ、この切断が <InlineMath math="x" /> との積が <InlineMath math="1^*" /> になることを、加法の場合と同様の評価で確かめられる。結合律・交換律・分配律は、各集合が有理数の演算によって定義されていることから、有理数の対応する法則に帰着して従う。順序が演算と整合すること、すなわち <InlineMath math="x < y" /> ならば <InlineMath math="x + z < y + z" />、および <InlineMath math="x, y > 0" /> ならば <InlineMath math="xy > 0" /> は、定義から直接確かめられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                実数は有理数と異なり、「穴がない」、すなわち<strong>完備である</strong>という性質を持ちます。デデキント構成の核心は以下の定理にあります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (デデキント切断による実数の完備性：上限公理の成立)">
                <p>
                    このように構成された実数体の集合 <InlineMath math="\mathbb{R}" /> は、<strong>上限を持つ公理（連続性公理）</strong>を満たす。
                    すなわち、「上に有界な空でない <InlineMath math="\mathbb{R}" /> の部分集合 <InlineMath math="S" /> は、必ず <InlineMath math="\mathbb{R}" /> の中に上限（最小の上界）を持つ」。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    実数全体 <InlineMath math="\mathbb{R}" /> の空でない部分集合 <InlineMath math="S" /> が、上に有界であるとする。実数 <InlineMath math="x \in S" /> はそれ自体が有理数の切断 <InlineMath math="(A_x, B_x)" /> であることに注意する。
                </p>
                <p className="mt-2">
                    上限となるべき実数（切断） <InlineMath math="c = (A_c, B_c)" /> の「下組 <InlineMath math="A_c" />」を次のように構成する。
                </p>
                <BlockMath math="A_c = \bigcup_{x \in S} A_x" />
                <p className="mt-2">
                    つまり、集合 <InlineMath math="S" /> に含まれるすべての実数 <InlineMath math="x" /> の「下組（有理数の集合）」を全部合併（和集合）したものを、新しい下組 <InlineMath math="A_c" /> とする。これによって作られた <InlineMath math="(A_c, B_c)" />（ただし <InlineMath math="B_c = \mathbb{Q} \setminus A_c" />）が切断の条件を満たし、かつ <InlineMath math="S" /> の上限になっていることを示す。
                </p>

                <p className="mt-4 font-bold">[Step 1: 妥当な切断であること]</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><InlineMath math="S" /> は空ではないので、ある <InlineMath math="x \in S" /> が存在し <InlineMath math="A_x \neq \emptyset" /> だから <InlineMath math="A_c \neq \emptyset" /> である。</li>
                    <li><InlineMath math="S" /> は上に有界なので、<InlineMath math="S" /> の上界となる実数 <InlineMath math="M = (A_M, B_M)" /> が存在する。任意の <InlineMath math="x \in S" /> について <InlineMath math="x \le M" /> なので <InlineMath math="A_x \subseteq A_M" /> である。したがってそれらの和集合 <InlineMath math="A_c" /> も <InlineMath math="A_c \subseteq A_M" /> を満たす。よって <InlineMath math="B_c \neq \emptyset" /> である。</li>
                    <li>順序性(2)と最大元非存在(3)も、和集合の性質と各 <InlineMath math="A_x" /> が切断の条件を満たしていることから容易に導かれる。</li>
                </ul>

                <p className="mt-4 font-bold">[Step 2: c が S の上界であること]</p>
                <p className="mt-2">
                    構成 <InlineMath math="\displaystyle A_c = \bigcup_{x \in S} A_x" /> より、任意の <InlineMath math="x \in S" /> に対して明らかに <InlineMath math="A_x \subseteq A_c" /> である。これは実数の定義的順序関係において <InlineMath math="x \le c" /> であることを意味する。したがって、<InlineMath math="c" /> は <InlineMath math="S" /> の上界である。
                </p>

                <p className="mt-4 font-bold">[Step 3: c が上限（最小の上界）であること]</p>
                <p className="mt-2">
                    <InlineMath math="y < c" /> となる任意の実数 <InlineMath math="y = (A_y, B_y)" />（すなわち <InlineMath math="A_y \subsetneq A_c" />）をとる。
                    <InlineMath math="A_y" /> は <InlineMath math="A_c" /> の真部分集合なので、<InlineMath math="A_c" /> には含まれるが <InlineMath math="A_y" /> には含まれない有理数 <InlineMath math="r" /> （<InlineMath math="r \in A_c \setminus A_y" />）が存在する。
                </p>
                <p className="mt-2">
                    <InlineMath math="A_c" /> は和集合なので、この <InlineMath math="r" /> は必ずある <InlineMath math="x_0 \in S" /> の下組 <InlineMath math="A_{x_0}" /> に含まれている（<InlineMath math="r \in A_{x_0}" />）。
                    <InlineMath math="r \notin A_y" /> だから、デデキント切断の性質より <InlineMath math="A_y \subsetneq A_{x_0}" />、すなわち <InlineMath math="y < x_0" /> となる。
                    ある <InlineMath math="x_0 \in S" /> に対して <InlineMath math="y < x_0" /> であるため、<InlineMath math="y" /> は上界ではあり得ない。
                </p>
                <p className="mt-2">
                    よって、<InlineMath math="c" /> は最小の上界、すなわち<strong>上限</strong>（Supremum）である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この証明の鮮やかな点は、上限を「和集合をとるだけ」という単純な集合論の操作で構成してしまうところにあります。
            </p>

            <ContentBox type="example" title="Example 1.2-5 (上限の計算)">
                <p>実数の集合</p>
                <BlockMath math="S = \{r^* \mid r \in \mathbb{Q},\ r > 0,\ r^2 < 2\}" />
                <p className="mt-2">（<InlineMath math="r^*" /> は有理数 <InlineMath math="r" /> に対応する切断）を考える。<InlineMath math="S" /> は <InlineMath math="2^*" /> を上界に持つ。Theorem 1.2-1 の証明により、上限の下組は</p>
                <BlockMath math="\bigcup_{r} \{q \mid q < r\} = \{q \mid \text{ある } r > 0,\ r^2 < 2 \text{ に対し } q < r\}" />
                <p className="mt-2"><InlineMath math="q \le 0" /> はこの集合に属し、<InlineMath math="0 < q" /> のときは <InlineMath math="q < r" /> となる <InlineMath math="r" /> が存在することと <InlineMath math="q^2 < 2" /> が同値である（<InlineMath math="\Rightarrow" /> は <InlineMath math="q^2 < r^2 < 2" />、<InlineMath math="\Leftarrow" /> は <InlineMath math="r = \dfrac{2q+2}{q+2}" /> をとる）。よって上限の下組は <InlineMath math="\{q \mid q \le 0 \ \text{または}\ q^2 < 2\}" /> となり、<InlineMath math="\sup S" /> は <InlineMath math="\sqrt{2}" /> に対応する切断である。</p>
            </ContentBox>

            <p>
                切断による構成の特徴を、他の構成と比べてまとめておきます。
            </p>

            <ContentBox type="remark" title="切断による構成の長所と短所">
                <p>切断による構成では、実数が有理数の集合だけで定義され、順序と上限の議論が極めて自然に進みます。一方で、加法・乗法が定義されたあとの体の公理の検証は、正負の場合分けを伴って煩雑になります。次節のコーシー列による構成は、これと対照的に、演算の定義が簡単で順序の扱いが少し複雑になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「デデキントの切断」を学びました。大切な点を次に整理します。続く §1.3 では「コーシー列による構成」に進みます。
            </p>

            {/* Summary Box */}
            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>デデキント切断とは、有理数直線のある地点での「切り口」を表現する集合のペアである (Definition 1.2-1)。</li>
                    <li>切り口そのものを「数（実数）」として定義することで、有理数の隙間を完全に埋めることができる (Definition 1.2-2)。</li>
                    <li>実数は順序体であり、デデキント切断による構成によって「上限の存在」が保証される (Theorem 1.2-1)。</li>
                    <li>切断の全体は全順序をなし (Proposition 1.2-1)、加法・乗法によって順序体となる (Proposition 1.2-2)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
