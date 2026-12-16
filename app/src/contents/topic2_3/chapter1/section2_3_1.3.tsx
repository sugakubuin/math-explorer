import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CauchySequencesAndCompletion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                デデキント切断による実数の構成法とは全く異なるアプローチで、カントール（Georg Cantor）やメーレー（Charles Méray）によってほぼ同時期に定式化されたのが、<strong>「コーシー列の同値類」</strong>による実数の構成法です。<br />
                このアプローチは、「行き先のないコーシー列」に対して「その列自体を新しい数（行き先）とみなしてしまおう」という思想に基づいています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有理数のコーシー列</h2>

            <p>
                数列が「ある一点（極限値）に収束する」ことを定義するには、収束先の数が存在しなければなりませんが、コーシー列の定義は収束先を使わずに、数列の項同士の関係だけで完結します。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (有理数列のコーシー列)">
                <p>
                    有理数の数列 <InlineMath math="\{a_n\}_{n=1}^\infty" /> が<strong>コーシー列（Cauchy sequence）</strong>であるとは、任意の有理数 <InlineMath math="\varepsilon > 0" /> に対して、ある自然数 <InlineMath math="N" /> が存在し、<InlineMath math="m, n \ge N" /> となるすべての <InlineMath math="m, n" /> について次が成り立つことである：
                </p>
                <BlockMath math="|a_m - a_n| < \varepsilon" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (コーシー列の確認)">
                <p>有理数列 <InlineMath math="a_n = 1/n" /> は、<InlineMath math="m, n \ge N" /> のとき <InlineMath math="|a_m - a_n| \le 1/m + 1/n \le 2/N" /> であり、<InlineMath math="N > 2/\varepsilon" /> ととれば <InlineMath math="|a_m - a_n| < \varepsilon" /> となるので、コーシー列である。</p>
                <p className="mt-2">また、<InlineMath math="\sqrt{2}" /> の小数展開の切り捨てによる有理数列 <InlineMath math="1,\ 1.4,\ 1.41,\ 1.414,\ \dots" /> は、<InlineMath math="m > n" /> のとき <InlineMath math="|a_m - a_n| < 10^{-(n-1)}" /> であるから、同様にコーシー列である。しかし、この数列は有理数の範囲に収束先を持たない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (コーシー列でない例)">
                <p><InlineMath math="a_n = (-1)^n" /> は、<InlineMath math="\varepsilon = 1" /> に対して、どんな <InlineMath math="N" /> をとっても <InlineMath math="m = N" />、<InlineMath math="n = N + 1" /> で <InlineMath math="|a_m - a_n| = 2 \ge \varepsilon" /> となるので、コーシー列でない。また調和級数の部分和 <InlineMath math="\displaystyle S_n = \sum_{k=1}^n 1/k" /> は、</p>
                <BlockMath math="|S_{2n} - S_n| = \sum_{k=n+1}^{2n} 1/k \ge n \cdot \dfrac{1}{2n} = \dfrac{1}{2}" />
                <p className="mt-2">であるから、<InlineMath math="\varepsilon = 1/2" /> に対して条件を満たす <InlineMath math="N" /> がなく、コーシー列でない。</p>
            </ContentBox>

            <p>
                同値関係を考える際に必要となる基本的な事実を準備します。コーシー列は収束先を持たなくても、項が互いに近づくという性質から、有界であることがわかります。
            </p>

            <ContentBox type="lemma" title="Lemma 1.3-1 (有理コーシー列は有界)">
                <p>有理数のコーシー列 <InlineMath math="\{a_n\}" /> は有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon = 1" /> に対するコーシー列の条件から、<InlineMath math="n \ge N" /> ならば <InlineMath math="|a_n - a_N| < 1" /> となる <InlineMath math="N" /> がある。したがって <InlineMath math="n \ge N" /> のとき <InlineMath math="|a_n| \le |a_N| + 1" /> であり、</p>
                <BlockMath math="|a_n| \le \max\{|a_1|, \dots, |a_{N-1}|,\ |a_N| + 1\}" />
                <p className="mt-2">がすべての <InlineMath math="n" /> について成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシー列の同値関係</h2>

            <p>
                §1.1 の Remark で見た、<InlineMath math="\sqrt{2}" /> へ向かう（はずの）数列 <InlineMath math="\{a_n\} = \{1, 1.4, 1.41, 1.414, \dots\}" /> は確かにコーシー列です。
                このコーシー列そのものを「新しい数（実数の <InlineMath math="\sqrt{2}" />）」とみなしてしまえば、穴は塞がりそうです。
            </p>
            <p>
                しかし、同じ <InlineMath math="\sqrt{2}" /> に向かうコーシー列は無限に作れます（例えば <InlineMath math="b_n = 1.414 + 1/n" /> という数列など）。これらをすべて「同じ１つの実数」として扱わなければなりません。
                そのために<strong>同値関係</strong>を定義します。
            </p>

            <ContentBox type="definition" title="Definition 1.3-2 (コーシー列の同値関係)">
                <p>
                    2つの有理コーシー列 <InlineMath math="\{a_n\}, \{b_n\}" /> が<strong>同値（equivalent）</strong>である（<InlineMath math="\{a_n\} \sim \{b_n\}" /> と書く）とは、その差の数列が <InlineMath math="0" /> に収束することである。
                    すなわち、任意の正の有理数 <InlineMath math="\varepsilon > 0" /> に対して、ある自然数 <InlineMath math="N" /> が存在し、<InlineMath math="n \ge N" /> となるすべての <InlineMath math="n" /> について次が成り立つことである：
                </p>
                <BlockMath math="|a_n - b_n| < \varepsilon \quad (\text{i.e., } \lim_{n \to \infty} (a_n - b_n) = 0)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (同値なコーシー列の確認)">
                <p>数列 <InlineMath math="a_n = 0" />（すべて <InlineMath math="0" />）と数列 <InlineMath math="b_n = 1/n" /> は、</p>
                <BlockMath math="\lim_{n \to \infty} (a_n - b_n) = \lim_{n \to \infty} (0 - 1/n) = 0" />
                <p className="mt-2">となるため、同値である。この2つは実数としての「<InlineMath math="0" />」に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、「コーシー列の同値関係」についての命題を述べます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (コーシー列の同値関係)">
                <p>Definition 1.3-2 の関係 <InlineMath math="\sim" /> は、有理コーシー列の全体 <InlineMath math="C" /> における同値関係である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反射律は <InlineMath math="a_n - a_n = 0" /> から、対称律は <InlineMath math="|b_n - a_n| = |a_n - b_n|" /> から従う。推移律を示す。<InlineMath math="\{a_n\} \sim \{b_n\}" />、<InlineMath math="\{b_n\} \sim \{c_n\}" /> とし、<InlineMath math="\varepsilon > 0" /> を任意にとる。<InlineMath math="\varepsilon/2" /> に対応する <InlineMath math="N_1, N_2" /> をとり <InlineMath math="N = \max\{N_1, N_2\}" /> とすると、<InlineMath math="n \ge N" /> のとき</p>
                <BlockMath math="|a_n - c_n| \le |a_n - b_n| + |b_n - c_n| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon" />
                <p className="mt-2">となる。よって <InlineMath math="\{a_n\} \sim \{c_n\}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同値類による実数体の定義（完備化）</h2>

            <p>
                同値関係 <InlineMath math="\sim" /> を導入することで、無数にあるコーシー列たちを「差が <InlineMath math="0" /> になるグループ」ごとに束ねて「同値類」を作ることができます。
            </p>

            <ContentBox type="definition" title="Definition 1.3-3 (同値類による実数の定義)">
                <p>
                    有理コーシー列 <InlineMath math="\{a_n\}" /> 全体の集合を <InlineMath math="C" /> とし、同値関係 <InlineMath math="\sim" /> による商集合 <InlineMath math="C / \sim" /> を、<strong>実数全体の集合 <InlineMath math="\mathbb{R}" /></strong> と定義する。
                </p>
                <BlockMath math="\mathbb{R} = C / \sim" />
                <p className="mt-2">
                    コーシー列 <InlineMath math="\{a_n\}" /> が属する同値類（実数）を <InlineMath math="[\{a_n\}]" /> と書く。
                    特に、すべての <InlineMath math="n" /> で <InlineMath math="a_n = q" /> （定数 <InlineMath math="q \in \mathbb{Q}" />）であるような定数数列の同値類 <InlineMath math="[\{q\}]" /> は、有理数 <InlineMath math="q" /> 自身と同一視する。
                </p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.3-4 (<InlineMath math="\sqrt{2}" /> を表す同値類)</span>}>
                <p>次のように、<InlineMath math="\sqrt{2}" /> を表す類を具体的に定める。ニュートン法の有理数列 <InlineMath math="a_1 = 1" />、</p>
                <BlockMath math="a_{n+1} = \dfrac{1}{2}\left(a_n + \dfrac{2}{a_n}\right)" />
                <p className="mt-2">は、<InlineMath math="n \ge 2" /> のとき <InlineMath math="a_n \ge 1" /> であり、<InlineMath math="a_{n+1} - a_n = \dfrac{2 - a_n^2}{2a_n}" /> の評価と <InlineMath math="a_n^2 - 2 \to 0" />（Example 1.1-2）により、コーシー列になる。その同値類 <InlineMath math="x = [\{a_n\}]" /> に対して、項ごとの積は <InlineMath math="\{a_n^2\}" /> であり、<InlineMath math="a_n^2 - 2 \to 0" /> より <InlineMath math="\{a_n^2\} \sim \{2\}" /> である。よって <InlineMath math="x \cdot x = [\{2\}] = 2" /> が成り立つ。この類 <InlineMath math="x" /> が、実数としての <InlineMath math="\sqrt{2}" /> である。</p>
            </ContentBox>

            <p>
                同値関係や商集合は、集合論で詳しく扱います。ここでは、「同値なものを1つにまとめて、新しい1つの対象とみなす操作」と理解しておけば十分です。
                このように「商空間（完備化空間）」として作られた実数の集合 <InlineMath math="\mathbb{R}" /> についても、四則演算や順序を自然に定義でき、それが体の公理を満たすことを証明できます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (同値類上の演算と順序体の公理)">
                <p>2つの実数（同値類）<InlineMath math="x = [\{a_n\}]" />、<InlineMath math="y = [\{b_n\}]" /> に対して、和と積を <InlineMath math="x + y = [\{a_n + b_n\}]" />、<InlineMath math="x \cdot y = [\{a_n b_n\}]" /> と定め、<InlineMath math="x > 0" /> を「ある有理数 <InlineMath math="c > 0" /> と <InlineMath math="N" /> が存在して <InlineMath math="n \ge N" /> ならば <InlineMath math="a_n \ge c" />」と定める。このとき、これらは代表元の取り方によらず定まり、<InlineMath math="\mathbb{R}" /> は順序体をなす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和と積が再びコーシー列になることを示す。有理コーシー列は有界であるから（Lemma 1.3-1）、<InlineMath math="|a_n|, |b_n| \le M" /> とできる。このとき</p>
                <BlockMath math="\begin{aligned} |a_m b_m - a_n b_n| &\le |a_m||b_m - b_n| + |b_n||a_m - a_n| \\ &\le M(|b_m - b_n| + |a_m - a_n|) \end{aligned}" />
                <p className="mt-2">であるから <InlineMath math="\{a_n b_n\}" /> はコーシー列である。和についても同様である。</p>
                <p className="mt-2">代表元の取り方によらないことを示す。<InlineMath math="\{a_n\} \sim \{a_n'\}" />、<InlineMath math="\{b_n\} \sim \{b_n'\}" /> とすると、</p>
                <BlockMath math="a_nb_n - a_n'b_n' = a_n(b_n - b_n') + b_n'(a_n - a_n')" />
                <p className="mt-2">であり、有界な数列と零列の積は零列であるから <InlineMath math="\{a_nb_n\} \sim \{a_n'b_n'\}" /> である。和も同様である。</p>
                <p className="mt-2">体の公理のうち、結合律・交換律・分配律は、各 <InlineMath math="n" /> で有理数の同じ法則が成り立つことから従う。零元は <InlineMath math="[\{0\}]" />、単位元は <InlineMath math="[\{1\}]" />、<InlineMath math="-x = [\{-a_n\}]" /> である。乗法の逆元を構成する。<InlineMath math="x \neq 0" /> すなわち <InlineMath math="\{a_n\}" /> が零列でないとすると、ある <InlineMath math="\varepsilon_0 > 0" /> について <InlineMath math="|a_n| \ge \varepsilon_0" /> となる <InlineMath math="n" /> が無限個ある。<InlineMath math="\varepsilon_0/2" /> に対するコーシー列の条件の <InlineMath math="N" /> をとり、<InlineMath math="n_0 \ge N" /> で <InlineMath math="|a_{n_0}| \ge \varepsilon_0" /> となるものを選ぶと、<InlineMath math="n \ge N" /> のとき</p>
                <BlockMath math="|a_n| \ge |a_{n_0}| - |a_n - a_{n_0}| > \varepsilon_0/2" />
                <p className="mt-2">となる。そこで <InlineMath math="b_n = 1/a_n" />（<InlineMath math="n \ge N" />）、<InlineMath math="b_n = 1" />（<InlineMath math="n < N" />）とおくと、</p>
                <BlockMath math="|b_m - b_n| = \dfrac{|a_n - a_m|}{|a_m a_n|} \le \dfrac{4}{\varepsilon_0^2}|a_m - a_n|" />
                <p className="mt-2">より <InlineMath math="\{b_n\}" /> はコーシー列であり、<InlineMath math="[\{b_n\}]" /> が <InlineMath math="x" /> の逆元である。</p>
                <p className="mt-2">順序については、上の議論から、零列でないコーシー列は十分大きな <InlineMath math="n" /> で符号が一定であることが分かる。これより、<InlineMath math="x \neq 0" /> ならば <InlineMath math="x > 0" /> または <InlineMath math="-x > 0" /> のちょうど一方が成り立ち、<InlineMath math="x, y > 0" /> ならば <InlineMath math="x + y > 0" />、<InlineMath math="xy > 0" /> である。<InlineMath math="x < y" /> を <InlineMath math="y - x > 0" /> で定めることにより、<InlineMath math="\mathbb{R}" /> は順序体となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                こうして得られた体 <InlineMath math="\mathbb{R}" /> では、有理数の定数列が <InlineMath math="\mathbb{Q}" /> を埋め込み、さらに極限の穴が塞がっていることを確認します。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (コーシー列による実数の完備性)">
                <p>コーシー列による実数の体 <InlineMath math="\mathbb{R}" /> について、<InlineMath math="\mathbb{Q}" /> は <InlineMath math="\mathbb{R}" /> の中で稠密であり、<InlineMath math="\mathbb{R}" /> の任意のコーシー列は <InlineMath math="\mathbb{R}" /> の中で収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = [\{a_n\}]" /> と有理数 <InlineMath math="q_N = [\{a_N\}]" />（定数列の類）に対し、<InlineMath math="x - q_N = [\{a_n - a_N\}]_n" /> である。<InlineMath math="\varepsilon > 0" /> を任意の有理数とし、<InlineMath math="N_0" /> を <InlineMath math="m, n \ge N_0" /> ならば <InlineMath math="|a_m - a_n| < \varepsilon" /> となる番号とすると、<InlineMath math="N \ge N_0" /> のとき <InlineMath math="|a_n - a_N| < \varepsilon" /> (<InlineMath math="n \ge N" />) であるから、<InlineMath math="|x - q_N| \le \varepsilon" /> が成り立つ。したがって、任意の実数 <InlineMath math="x" /> は有理数 <InlineMath math="q_N" /> によって任意に近似でき、<InlineMath math="\mathbb{Q}" /> は稠密である。</p>
                <p className="mt-2">実数のコーシー列 <InlineMath math="(x_k)" /> が与えられたとする。稠密性により、各 <InlineMath math="k" /> について有理数 <InlineMath math="r_k" /> で <InlineMath math="|x_k - r_k| < 1/k" /> となるものがとれる。<InlineMath math="\{r_k\}" /> は有理コーシー列である（<InlineMath math="|r_k - r_l| \le |r_k - x_k| + |x_k - x_l| + |x_l - r_l|" /> による）。その同値類 <InlineMath math="x = [\{r_k\}]" /> について、上の近似から <InlineMath math="|x - r_k| \to 0" /> であり、<InlineMath math="|x_k - x| \le |x_k - r_k| + |r_k - x| \to 0" /> となるから、<InlineMath math="x_k \to x" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                コーシー列による構成は、「穴のある空間のコーシー列を新しい点として加える」という考え方で、後の章や他の分野に引き継がれます。
            </p>

            <ContentBox type="remark" title="完備化の考え方">
                <p>実数をコーシー列の同値類として構成する手法は、距離空間の完備化と呼ばれる一般的な構成の原型です。この考え方は 5.3 節の一様連続関数の延長、位相空間論や関数解析（バナッハ空間の構成）で繰り返し現れます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「コーシー列による構成」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「2つの構成の同値性」を扱います。
            </p>

            {/* Summary Box */}
            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有理コーシー列とは、項同士が互いに近づいていく数列である (Definition 1.3-1)。</li>
                    <li>同じ極限を持つ可能性のある数列同士に同値関係を定義する (Definition 1.3-2)。</li>
                    <li>コーシー列の同値類を一つの「実数」として定義することで、実数全体を構成する (Definition 1.3-3)。</li>
                    <li>この手法は一般の距離空間の「完備化」へと応用される。</li>
                    <li>コーシー列の類の全体は、体の演算と順序をもち (Proposition 1.3-2)、有理数が稠密で、コーシー列がすべて収束する (Theorem 1.3-1)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
