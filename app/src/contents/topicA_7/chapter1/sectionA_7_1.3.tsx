import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ShannonPerfectSecrecy() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">暗号が「安全である」とは、どういうことでしょうか。「鍵が分からないと平文が分からない」という説明は、直感的にはもっともですが、数学の命題としては曖昧です。たとえば、平文の一部だけが分かってしまう暗号や、平文が「はい」か「いいえ」のどちらかだと分かってしまう暗号は、どう評価すればよいでしょうか。</p>

            <p className="leading-relaxed">1949 年にクロード・シャノンは、この問いに一つの明快な答えを与えました。暗号文を見る前と見た後で、平文についての知識が変わらないとき、暗号は完全に秘匿されている、というものです。この節では、この定義を、条件付き確率を使って正確に述べ、同値な条件や、攻撃者との実験による言い換えを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">条件付き確率と独立性</h2>

            <p className="leading-relaxed">「暗号文を見た後で、平文についての知識がどう変わるか」を表すには、ある事象が起きたと分かったときの、別の事象の確率が必要です。これが条件付き確率です。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (条件付き確率と独立)">
                <p>事象 <InlineMath math="A" />、<InlineMath math="B" /> で <InlineMath math="P(B) > 0" /> のとき、<InlineMath math="B" /> のもとでの <InlineMath math="A" /> の<b>条件付き確率（conditional probability）</b>を</p>
                <BlockMath math="P(A \mid B) = \frac{P(A \cap B)}{P(B)}" />
                <p>と定める。<InlineMath math="P(A \cap B) = P(A) P(B)" /> が成り立つとき、<InlineMath math="A" /> と <InlineMath math="B" /> は<b>独立（independent）</b>であるという。<InlineMath math="P(B) > 0" /> のとき、これは <InlineMath math="P(A \mid B) = P(A)" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (2 つのサイコロ)">
                <p>公平な 2 つのサイコロを振り、1 つ目の目を <InlineMath math="a" />、2 つ目の目を <InlineMath math="b" /> とする。36 通りの組 <InlineMath math="(a, b)" /> は同様に確からしい。事象 <InlineMath math="A" /> を「和が 7」、<InlineMath math="B" /> を「<InlineMath math="a = 3" />」、<InlineMath math="C" /> を「和が 8」とする。</p>
                <p className="mt-2"><InlineMath math="P(A) = 6/36 = 1/6" />、<InlineMath math="P(B) = 1/6" />、<InlineMath math="P(A \cap B) = P(\{(3, 4)\}) = 1/36" /> なので、<InlineMath math="P(A \mid B) = (1/36)/(1/6) = 1/6 = P(A)" /> となり、<InlineMath math="A" /> と <InlineMath math="B" /> は独立である。</p>
                <p className="mt-2">一方 <InlineMath math="P(C) = 5/36" /> で、<InlineMath math="P(C \cap B) = P(\{(3, 5)\}) = 1/36" /> なので、<InlineMath math="P(C \mid B) = 1/6 \ne 5/36 = P(C)" /> となり、<InlineMath math="C" /> と <InlineMath math="B" /> は独立でない。</p>
            </ContentBox>

            <p className="leading-relaxed">暗号の安全性の議論では、「平文が <InlineMath math="m" /> のときに暗号文が <InlineMath math="c" /> になる確率」から、「暗号文が <InlineMath math="c" /> と分かったときに平文が <InlineMath math="m" /> である確率」を計算する場面が多くあります。この向きの入れ替えには、次のベイズの定理を使います。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (全確率の公式とベイズの定理)">
                <p>標本空間が、互いに素な事象 <InlineMath math="B_1, \ldots, B_r" />（各 <InlineMath math="P(B_i) > 0" />）に分割されているとき、任意の事象 <InlineMath math="A" /> について、次が成り立つ。</p>
                <p>(1) 全確率の公式：</p>
                <BlockMath math="P(A) = \sum_{i=1}^{r} P(A \mid B_i) P(B_i)" />
                <p>(2) ベイズの定理（<InlineMath math="P(A) > 0" /> のとき）：</p>
                <BlockMath math="P(B_i \mid A) = \frac{P(A \mid B_i) P(B_i)}{P(A)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A" /> は、互いに素な事象 <InlineMath math="A \cap B_i" /> の和なので、<InlineMath math="\displaystyle P(A) = \sum_i P(A \cap B_i)" /> である。条件付き確率の定義から <InlineMath math="P(A \cap B_i) = P(A \mid B_i) P(B_i)" /> なので、(1) を得る。</p>
                <p className="mt-2">(2) 定義から <InlineMath math="P(B_i \mid A) = P(A \cap B_i)/P(A) = P(A \mid B_i) P(B_i)/P(A)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ベイズの定理で、鍵の分布が偏っている暗号を調べてみましょう。次の例は、鍵が一様でないために、暗号文を見ると平文についての知識が変わってしまう、という現象を示しています。</p>

            <ContentBox type="example" title="Example 1.3-2 (偏った鍵による情報の漏れ)">
                <p>1 ビットの平文 <InlineMath math="M \in \{0, 1\}" /> を、1 ビットの鍵 <InlineMath math="K" /> との XOR <InlineMath math="C = M \oplus K" /> で暗号化する。鍵が偏っていて、<InlineMath math="\Pr[K = 0] = 3/4" />、<InlineMath math="\Pr[K = 1] = 1/4" /> であり、平文は <InlineMath math="\Pr[M = 0] = \Pr[M = 1] = 1/2" /> で、<InlineMath math="K" /> と独立だとする。</p>
                <p className="mt-2">暗号文 <InlineMath math="C = 0" /> となるのは、<InlineMath math="(M, K) = (0, 0)" /> か <InlineMath math="(1, 1)" /> のときなので、<InlineMath math="\Pr[C = 0 \mid M = 0] = \Pr[K = 0] = 3/4" />、<InlineMath math="\Pr[C = 0 \mid M = 1] = \Pr[K = 1] = 1/4" /> である。全確率の公式から <InlineMath math="\Pr[C = 0] = (3/4)(1/2) + (1/4)(1/2) = 1/2" /> で、ベイズの定理より</p>
                <BlockMath math="\Pr[M = 0 \mid C = 0] = \frac{(3/4)(1/2)}{1/2} = \frac{3}{4}" />
                <p>である。暗号文が 0 だと分かっただけで、<InlineMath math="M = 0" /> の確率が、事前の 1/2 から 3/4 に変わった。この暗号は、情報を漏らしている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全秘匿性の定義</h2>

            <p className="leading-relaxed">Example 1.3-2 では、暗号文を見ることで、平文の確率が変わりました。シャノンは、これが一切起こらない暗号を、完全に秘匿されたものと定義しました。ここで重要なのは、平文の分布をどんな形にも限定しないことです。攻撃者は、平文がどのように選ばれるかについて、どんな知識をもっていてもよいとします。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (完全秘匿性)">
                <p>暗号方式 <InlineMath math="\Pi" /> が<b>完全秘匿（perfectly secret）</b>であるとは、<InlineMath math="\mathcal{M}" /> 上の任意の確率分布に従う確率変数 <InlineMath math="M" />（鍵 <InlineMath math="K" /> と独立）と、<InlineMath math="C = \mathrm{Enc}_K(M)" /> について、<InlineMath math="\Pr[C = c] > 0" /> であるすべての <InlineMath math="m \in \mathcal{M}" />、<InlineMath math="c \in \mathcal{C}" /> に対して、</p>
                <BlockMath math="\Pr[M = m \mid C = c] = \Pr[M = m]" />
                <p>が成り立つことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (1 文字のシーザー暗号は完全秘匿)">
                <p>1 文字のシーザー暗号（鍵は一様）を考える。Example 1.2-5 から、任意の <InlineMath math="m" />、<InlineMath math="c" /> について <InlineMath math="\Pr[C = c \mid M = m] = \Pr[\mathrm{Enc}_K(m) = c] = 1/26" /> である。全確率の公式から、<InlineMath math="\displaystyle \Pr[C = c] = \sum_m \Pr[M = m] \cdot \frac{1}{26} = \frac{1}{26}" /> となり、ベイズの定理より</p>
                <BlockMath math="\Pr[M = m \mid C = c] = \frac{(1/26)\Pr[M = m]}{1/26} = \Pr[M = m]" />
                <p>が成り立つ。したがって、1 文字のシーザー暗号は完全秘匿である。</p>
            </ContentBox>

            <p className="leading-relaxed">この定義は、すべての平文の分布で確かめる必要があり、そのままでは扱いにくいものです。次の補題は、これを、平文を 2 つだけ比べる簡単な条件に言い換えます。以降の証明は、この補題を使います。</p>

            <ContentBox type="lemma" title="Lemma 1.3-1 (完全秘匿性の同値条件)">
                <p>暗号方式 <InlineMath math="\Pi" /> が完全秘匿であることは、任意の <InlineMath math="m_0, m_1 \in \mathcal{M}" /> と <InlineMath math="c \in \mathcal{C}" /> について、</p>
                <BlockMath math="\Pr[\mathrm{Enc}_K(m_0) = c] = \Pr[\mathrm{Enc}_K(m_1) = c]" />
                <p>が成り立つことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>鍵 <InlineMath math="K" /> は平文 <InlineMath math="M" /> と独立なので、<InlineMath math="\Pr[M = m] > 0" /> のとき <InlineMath math="\Pr[C = c \mid M = m] = \Pr[\mathrm{Enc}_K(m) = c]" /> である。</p>
                <p className="mt-2">(⇒) <InlineMath math="M" /> を <InlineMath math="\mathcal{M}" /> 上の一様分布とする。完全秘匿性とベイズの定理から、<InlineMath math="\Pr[C = c] > 0" /> のとき、<InlineMath math="\Pr[C = c \mid M = m] = \Pr[M = m \mid C = c]\Pr[C = c]/\Pr[M = m] = \Pr[C = c]" /> となり、すべての <InlineMath math="m" /> で同じ値をとる。したがって、<InlineMath math="\Pr[C = c] > 0" /> のとき <InlineMath math="\Pr[\mathrm{Enc}_K(m_0) = c] = \Pr[\mathrm{Enc}_K(m_1) = c]" /> である。<InlineMath math="\Pr[C = c] = 0" /> のときは、すべての <InlineMath math="m" /> で <InlineMath math="\Pr[\mathrm{Enc}_K(m) = c] = 0" /> なので、等式は両辺とも 0 で成り立つ。</p>
                <p className="mt-2">(⇐) 各 <InlineMath math="c" /> について、共通の値を <InlineMath math="q_c = \Pr[\mathrm{Enc}_K(m) = c]" /> とおく。任意の分布の <InlineMath math="M" /> に対して、全確率の公式から <InlineMath math="\displaystyle \Pr[C = c] = \sum_m \Pr[M = m] q_c = q_c" /> である。<InlineMath math="\Pr[C = c] > 0" /> のとき、ベイズの定理より <InlineMath math="\Pr[M = m \mid C = c] = q_c \Pr[M = m]/q_c = \Pr[M = m]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題は、「どの平文を暗号化しても、暗号文の分布が同じ」という見やすい形をしています。この形を使うと、2 文字のシーザー暗号が完全秘匿でないことが、1 つの暗号文を見るだけで確かめられます。</p>

            <ContentBox type="example" title="Example 1.3-4 (2 文字のシーザー暗号は完全秘匿でない)">
                <p>2 文字の平文 <InlineMath math="(m_1, m_2) \in \mathbb{Z}_{26}^2" /> の両方を、同じ鍵 <InlineMath math="k" /> でずらすシーザー暗号 <InlineMath math="\mathrm{Enc}_k(m_1, m_2) = (m_1 + k,\ m_2 + k)" /> を考える。暗号文 <InlineMath math="c = (0, 0)" />（AA）に対して、平文 AA ならば <InlineMath math="k = 0" /> のときに限り <InlineMath math="c" /> になるので <InlineMath math="\Pr[\mathrm{Enc}_K(\mathrm{AA}) = c] = 1/26" /> である。</p>
                <p className="mt-2">平文 AB の暗号文は <InlineMath math="(k, 1 + k)" /> で、2 つの文字が必ず異なるので、<InlineMath math="c = (0, 0)" /> になることはない。すなわち <InlineMath math="\Pr[\mathrm{Enc}_K(\mathrm{AB}) = c] = 0 \ne 1/26" /> である。Lemma 1.3-1 により、この暗号は完全秘匿でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">情報理論的安全性の意味</h2>

            <p className="leading-relaxed">完全秘匿性は、条件付き確率の等式として定義されましたが、攻撃者の立場から言い換えることもできます。暗号文を見た攻撃者が、2 つの平文候補のどちらが暗号化されたかを当てる、というゲームです。この実験の形は、第 2 章以降のすべての安全性の定義で、繰り返し使います。</p>

            <ContentBox type="definition" title="Definition 1.3-3 (盗聴者に対する識別実験)">
                <p>暗号方式 <InlineMath math="\Pi" /> と攻撃者 <InlineMath math="\mathcal{A}" /> に対する<b>識別実験（indistinguishability experiment）</b>を、次で定める。</p>
                <p>(1) <InlineMath math="\mathcal{A}" /> が、2 つの平文 <InlineMath math="m_0, m_1 \in \mathcal{M}" /> を出力する。</p>
                <p>(2) 鍵 <InlineMath math="K \leftarrow \mathrm{Gen}" /> と、一様なビット <InlineMath math="b \in \{0, 1\}" /> を選び、<InlineMath math="c = \mathrm{Enc}_K(m_b)" /> を <InlineMath math="\mathcal{A}" /> に渡す。</p>
                <p>(3) <InlineMath math="\mathcal{A}" /> が、ビット <InlineMath math="b'" /> を出力する。<InlineMath math="b' = b" /> のとき、<InlineMath math="\mathcal{A}" /> は<b>成功</b>したという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-5 (2 文字のシーザー暗号を破る攻撃者)">
                <p>Example 1.3-4 の 2 文字のシーザー暗号に対し、攻撃者 <InlineMath math="\mathcal{A}" /> は、平文 <InlineMath math="m_0 = \mathrm{AA}" />、<InlineMath math="m_1 = \mathrm{AB}" /> を出力する。暗号文 <InlineMath math="c = (c_1, c_2)" /> を受け取ったら、<InlineMath math="c_1 = c_2" /> ならば <InlineMath math="b' = 0" />、そうでなければ <InlineMath math="b' = 1" /> と出力する。</p>
                <p className="mt-2"><InlineMath math="b = 0" /> のとき、暗号文は <InlineMath math="(k, k)" /> で必ず <InlineMath math="c_1 = c_2" /> となり、<InlineMath math="b = 1" /> のとき、暗号文は <InlineMath math="(k, k + 1)" /> で必ず <InlineMath math="c_1 \ne c_2" /> となる。したがって、成功確率は 1 である。</p>
            </ContentBox>

            <p className="leading-relaxed">完全秘匿な暗号方式では、この実験でどんな攻撃者も、成功確率が 1/2、つまり当てずっぽうと同じになります。逆に、どんな攻撃者でも成功確率が 1/2 ならば、暗号方式は完全秘匿です。この両方向を示します。ここでの攻撃者には、計算量の制限がないことに注意してください。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (完全秘匿性と識別実験)">
                <p>暗号方式 <InlineMath math="\Pi" /> が完全秘匿であることは、計算量に制限のない任意の攻撃者 <InlineMath math="\mathcal{A}" /> について、識別実験で <InlineMath math="\mathcal{A}" /> が成功する確率が <InlineMath math="1/2" /> であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(⇒) <InlineMath math="\Pi" /> が完全秘匿とする。Lemma 1.3-1 から、暗号文 <InlineMath math="c" /> の分布は、<InlineMath math="b = 0" /> のときと <InlineMath math="b = 1" /> のときで等しい。したがって、攻撃者が受け取る <InlineMath math="c" /> は、<InlineMath math="b" /> と独立な確率変数で、出力 <InlineMath math="b'" /> も、<InlineMath math="b" /> と独立である。<InlineMath math="b" /> は一様なので、<InlineMath math="\Pr[b' = b] = 1/2" /> となる。</p>
                <p className="mt-2">(⇐) <InlineMath math="\Pi" /> が完全秘匿でないとする。Lemma 1.3-1 から、ある <InlineMath math="m_0, m_1, c^*" /> で、<InlineMath math="p_0 = \Pr[\mathrm{Enc}_K(m_0) = c^*]" />、<InlineMath math="p_1 = \Pr[\mathrm{Enc}_K(m_1) = c^*]" /> が <InlineMath math="p_0 \ne p_1" /> を満たす。必要なら <InlineMath math="m_0" /> と <InlineMath math="m_1" /> を入れ替えて <InlineMath math="p_0 > p_1" /> とする。攻撃者 <InlineMath math="\mathcal{A}" /> を、<InlineMath math="m_0, m_1" /> を出力し、<InlineMath math="c = c^*" /> ならば <InlineMath math="b' = 0" />、そうでなければ <InlineMath math="b' = 1" /> と出力するものとする。成功確率は</p>
                <BlockMath math="\frac{1}{2} p_0 + \frac{1}{2} (1 - p_1) = \frac{1}{2} + \frac{p_0 - p_1}{2} > \frac{1}{2}" />
                <p>となり、1/2 ではない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="「情報理論的」安全性という名前">
                <p>完全秘匿性は、攻撃者の計算能力に何も仮定を置かない安全性です。攻撃者がどれだけ速い計算機をもっていても、また、暗号文の可能な平文を全部書き出せるほどの時間があっても、暗号文は、平文について何の手がかりも与えません。この安全性は、シャノンが創始した情報理論の考え方に基づくため、情報理論的安全性（information-theoretic security）とよばれます。</p>
                <p className="mt-2">これに対して、攻撃者の計算量を制限したうえでの安全性を、計算量的安全性（computational security）といいます。第 2 章以降で扱う暗号は、すべて計算量的な安全性をもつものです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、完全秘匿性を、条件付き確率、暗号文の分布の同値な条件、攻撃者との実験という 3 つの形で定式化しました。では、完全秘匿な暗号は実際に存在するのでしょうか。次の節 §1.4 で、その代表であるワンタイムパッドを定義し、完全秘匿性を証明するとともに、完全秘匿性のために必要な鍵の長さを調べます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>条件付き確率とベイズの定理により、暗号文を見た後の平文の確率が計算できる（Definition 1.3-1、Proposition 1.3-1）。</li>
                    <li>完全秘匿性は、暗号文を知っても平文の事後確率が事前確率と等しいこと（Definition 1.3-2）。</li>
                    <li>完全秘匿性は、どの 2 つの平文でも暗号文の分布が等しいことと同値（Lemma 1.3-1）。</li>
                    <li>完全秘匿性は、計算量に制限のない攻撃者でも識別実験の成功確率が 1/2 であることと同値（Proposition 1.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
