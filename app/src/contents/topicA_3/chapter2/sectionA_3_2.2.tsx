import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function PumpingLemmaForRegularLanguages() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有限個の状態しかもたない機械には、できないことがあります。たとえば、「0 が <InlineMath math="n" /> 個続いたあと、1 がちょうど <InlineMath math="n" /> 個続く」語を判定するには、0 の個数を数えておく必要がありますが、<InlineMath math="n" /> はいくらでも大きくなるので、有限個の状態では覚えきれません。この直観を、厳密な定理として述べたものが、ポンプの補題です。</p>

            <p className="leading-relaxed">この節では、まず正規言語のポンプの補題（Theorem 2.2-1）を証明します。十分に長い語を受理する DFA は、途中で同じ状態を 2 度通るので、その間の部分をくり返しても（あるいは取り除いても）受理されます。続いて、この補題を背理法で使い、正規でない言語の例をいくつか示します。補題は「正規言語であるための必要条件」であって、十分条件ではないことも、最後に確認します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポンプの補題</h2>

            <p className="leading-relaxed">DFA が <InlineMath math="p" /> 個の状態をもつとします。長さ <InlineMath math="p" /> 以上の語を読むと、読み始める前の状態も含めて <InlineMath math="p + 1" /> 個以上の状態を順に通るので、鳩の巣原理により、同じ状態を 2 度通ります。この 2 度の間に読んだ部分語が「ポンプのくり返し部分」になります。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (正規言語のポンプの補題)">
                <p><InlineMath math="L" /> が正規言語ならば、次をみたす整数 <InlineMath math="p \ge 1" /> が存在する。<InlineMath math="|w| \ge p" /> をみたす任意の <InlineMath math="w \in L" /> は、次の 3 つの条件をみたす分解 <InlineMath math="w = xyz" /> をもつ。</p>
                <p>(1) <InlineMath math="|y| \ge 1" /> である。</p>
                <p>(2) <InlineMath math="|xy| \le p" /> である。</p>
                <p>(3) すべての <InlineMath math="i \ge 0" /> に対して、次が成り立つ。</p>
                <BlockMath math="xy^iz \in L" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L = L(M)" /> となる DFA <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> をとり、<InlineMath math="p = |Q|" /> とおく。<InlineMath math="w = a_1 \cdots a_n \in L" />、<InlineMath math="n \ge p" /> とし、<InlineMath math="r_j = \hat\delta(q_0, a_1 \cdots a_j)" />（<InlineMath math="0 \le j \le p" />）とおく。<InlineMath math="r_0, \ldots, r_p" /> は <InlineMath math="p + 1" /> 個で、状態は <InlineMath math="p" /> 個しかないので、<InlineMath math="r_s = r_t" /> となる <InlineMath math="0 \le s < t \le p" /> がある。</p>
                <p className="mt-2"><InlineMath math="x = a_1 \cdots a_s" />、<InlineMath math="y = a_{s+1} \cdots a_t" />、<InlineMath math="z = a_{t+1} \cdots a_n" /> とおく。<InlineMath math="|y| = t - s \ge 1" /> であり、<InlineMath math="|xy| = t \le p" /> である。<InlineMath math="r_s = r_t" /> より <InlineMath math="\hat\delta(r_s, y) = r_s" /> なので、Proposition 1.2-1 から、任意の <InlineMath math="i \ge 0" /> に対して <InlineMath math="\hat\delta(r_s, y^i) = r_s" /> となる。したがって</p>
                <BlockMath math="\hat\delta(q_0, xy^iz) = \hat\delta(r_s, z) = \hat\delta(q_0, w) \in F" />
                <p>であり、<InlineMath math="xy^iz \in L" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>ポンプの補題の分解。語 <InlineMath math="w = xyz" /> を読む経路が、状態 <InlineMath math="r_s = r_t" /> でループをつくる。ループを <InlineMath math="i" /> 周すると <InlineMath math="xy^iz" /> を読むことになる。</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="leading-relaxed">補題の主張を、具体的な正規言語で確かめます。補題の「<InlineMath math="p" />」は、言語を受理する DFA の状態数以上であれば、何でもよいことに注意してください。</p>

            <ContentBox type="example" title="Example 2.2-1 ((ab)* でのポンプの分解)">
                <p><InlineMath math="L = L((ab)^*)" /> を受理する DFA は、初期状態かつ受理状態の <InlineMath math="s_0" />、<InlineMath math="a" /> を読んだあとの <InlineMath math="s_1" />、行き止まりの <InlineMath math="d" /> の 3 状態でつくれるので、<InlineMath math="p = 3" /> がとれる。語 <InlineMath math="w = abab" />（長さ 4 は 3 以上）を、<InlineMath math="x = \varepsilon" />、<InlineMath math="y = ab" />、<InlineMath math="z = ab" /> と分解する。<InlineMath math="|y| = 2 \ge 1" />、<InlineMath math="|xy| = 2 \le 3" /> であり、<InlineMath math="xy^iz = (ab)^{i+1} \in L" /> がすべての <InlineMath math="i \ge 0" /> で成り立つ。ここでは、ループが <InlineMath math="s_0 \to s_1 \to s_0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規でない言語の証明</h2>

            <p className="leading-relaxed">補題の対偶を使うと、言語が正規でないことを示せます。「どんな <InlineMath math="p" /> に対しても、ポンプの条件をみたさない語 <InlineMath math="w" /> が存在する」ことを示せばよく、通常は <InlineMath math="p" /> に依存して <InlineMath math="w" /> を選び、条件 (1)(2) をみたす分解のすべてについて、条件 (3) が崩れることを確かめます。</p>

            <ContentBox type="example" title="Example 2.2-2 (0 の個数と 1 の個数が等しい語)">
                <p><InlineMath math="L = \{0^n1^n \mid n \ge 0\}" /> が正規でないことを示す。正規であると仮定して、<InlineMath math="p" /> を補題の整数とし、<InlineMath math="w = 0^p1^p \in L" /> を選ぶ。<InlineMath math="|xy| \le p" /> より、<InlineMath math="xy" /> は <InlineMath math="w" /> の先頭の <InlineMath math="p" /> 文字（すべて 0）に含まれるので、<InlineMath math="y = 0^k" />（<InlineMath math="k \ge 1" />）と書ける。このとき <InlineMath math="i = 0" /> として</p>
                <BlockMath math="xy^0z = 0^{p-k}1^p" />
                <p>は、0 の個数が 1 の個数より少ないので <InlineMath math="L" /> に属さない。これは補題に反する。したがって <InlineMath math="L" /> は正規でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (平方数の長さの語)">
                <p><InlineMath math="L = \{a^{n^2} \mid n \ge 0\}" /> が正規でないことを示す。正規と仮定し、<InlineMath math="w = a^{p^2}" /> を選ぶ。分解 <InlineMath math="w = xyz" /> で <InlineMath math="|y| = k" />（<InlineMath math="1 \le k \le p" />）とすると、<InlineMath math="xy^2z" /> の長さは <InlineMath math="p^2 + k" /> である。</p>
                <BlockMath math="p^2 < p^2 + k \le p^2 + p < (p + 1)^2" />
                <p className="mt-2">なので、<InlineMath math="p^2 + k" /> は平方数でなく、<InlineMath math="xy^2z \notin L" /> である。補題に反するので、<InlineMath math="L" /> は正規でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-4 (同じ語を 2 度くり返した語)">
                <p><InlineMath math="\Sigma = \{a, b\}" /> 上の <InlineMath math="L = \{uu \mid u \in \Sigma^*\}" /> が正規でないことを示す。正規と仮定し、<InlineMath math="w = a^pba^pb = uu" /> を選ぶ（<InlineMath math="u = a^pb" />）。<InlineMath math="|xy| \le p" /> より <InlineMath math="y = a^k" />（<InlineMath math="k \ge 1" />）で、<InlineMath math="xy^2z = a^{p+k}ba^pb" /> である。</p>
                <p className="mt-2">これが <InlineMath math="vv" /> の形だとすると、<InlineMath math="|v| = p + 1 + k/2" /> であるが、最初の <InlineMath math="b" /> は <InlineMath math="p + k + 1 > |v|" /> 番目にあるので、<InlineMath math="v" /> は <InlineMath math="b" /> を含まず、<InlineMath math="vv" /> も <InlineMath math="b" /> を含まない。ところが <InlineMath math="xy^2z" /> は <InlineMath math="b" /> を含むので、矛盾である。よって <InlineMath math="xy^2z \notin L" /> であり、<InlineMath math="L" /> は正規でない。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで挙げた言語は、第 3 章以降で別の機械によって扱うことになります。その中でも、<InlineMath math="\{0^n1^n\}" /> は文脈自由文法で、<InlineMath math="\{uu\}" /> は、さらに強い模型でないと扱えません。</p>

            <ContentBox type="remark" title="ポンプの補題は必要条件にすぎない">
                <p>ポンプの補題は、正規言語であるための必要条件であって、十分条件ではありません。たとえば、<InlineMath math="\Sigma = \{a, b, c\}" /> 上の言語 <InlineMath math="\{a^ib^jc^k \mid i = 1 \Rightarrow j = k\}" /> は、補題の条件をみたしますが、正規言語ではありません（ここでは証明を省略します）。したがって、「補題の条件をみたすから正規」とは結論できません。次の §2.3 で述べるミヒル・ネローデの定理は、正規言語であるための必要十分条件を与えます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、言語を受理する DFA のうち、状態数が最小のものが、ただ 1 つに決まることを示します。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規言語のポンプの補題：十分に長い語は、<InlineMath math="w = xyz" />（<InlineMath math="|y| \ge 1" />、<InlineMath math="|xy| \le p" />）と分解でき、<InlineMath math="y" /> を何度くり返しても（0 回を含む）言語に属する。</li>
                    <li>補題は、対偶をとって使い、<InlineMath math="p" /> に依存して語を選んで、すべての分解で矛盾を示すことで、言語が正規でないことを証明する。</li>
                    <li><InlineMath math="\{0^n1^n\}" />、<InlineMath math="\{a^{n^2}\}" />、<InlineMath math="\{uu\}" /> は、正規でない。補題は必要条件にすぎない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
