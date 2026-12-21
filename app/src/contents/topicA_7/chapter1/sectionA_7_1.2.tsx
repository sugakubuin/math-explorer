import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FormalDefinitionOfEncryption() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で見た古典暗号は、どれも「文字をずらす」という具体的な手順で説明されていました。しかし、「どの暗号が安全か」「どんな攻撃にも耐えるとはどういうことか」を議論するには、個々の暗号の手順を超えて、暗号とは何かを数学的に定義する必要があります。この節では、暗号方式を、鍵生成、暗号化、復号の 3 つのアルゴリズムの組として定義します。</p>

            <p className="leading-relaxed">もう 1 つの準備は、確率の言葉です。鍵は乱数で選ぶので、暗号文も確率変数になります。完全秘匿性（§1.3）や計算量的安全性（第 2 章以降）は、すべて確率を使って述べられます。この科目では、有限集合上の確率だけを使うので、その範囲で必要な言葉を、この節で整理します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">暗号方式と正確性</h2>

            <p className="leading-relaxed">暗号を使う場面では、まず、通信する 2 人が鍵を決めます。送る側は、鍵と平文から暗号文を作り、受け取る側は、同じ鍵と暗号文から平文を取り出します。この 3 つの操作を、アルゴリズムとして書き表します。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (暗号方式)">
                <p><b>暗号方式（encryption scheme）</b>は、次の 3 つのアルゴリズムの組 <InlineMath math="\Pi = (\mathrm{Gen}, \mathrm{Enc}, \mathrm{Dec})" /> と、有限集合 <InlineMath math="\mathcal{M}" />、<InlineMath math="\mathcal{K}" />、<InlineMath math="\mathcal{C}" /> からなる。</p>
                <p>(1) <b>鍵生成</b> <InlineMath math="\mathrm{Gen}" />：乱数を使って、鍵 <InlineMath math="k \in \mathcal{K}" /> を出力する確率的アルゴリズム。</p>
                <p>(2) <b>暗号化</b> <InlineMath math="\mathrm{Enc}" />：鍵 <InlineMath math="k" /> と平文 <InlineMath math="m \in \mathcal{M}" /> から、暗号文 <InlineMath math="c \in \mathcal{C}" /> を出力するアルゴリズム。<InlineMath math="c = \mathrm{Enc}_k(m)" /> と書く。乱数を使ってもよい。</p>
                <p>(3) <b>復号</b> <InlineMath math="\mathrm{Dec}" />：鍵 <InlineMath math="k" /> と暗号文 <InlineMath math="c" /> から、平文を出力する決定的アルゴリズム。<InlineMath math="m = \mathrm{Dec}_k(c)" /> と書く。</p>
                <p><InlineMath math="\mathcal{M}" /> を<b>平文空間</b>、<InlineMath math="\mathcal{K}" /> を<b>鍵空間</b>、<InlineMath math="\mathcal{C}" /> を<b>暗号文空間</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (シーザー暗号の形式化)">
                <p>シーザー暗号（Definition 1.1-1）は、<InlineMath math="\mathcal{M} = \mathcal{C} = \mathbb{Z}_{26}" />（1 文字の場合）、<InlineMath math="\mathcal{K} = \mathbb{Z}_{26}" /> とし、次の 3 つで与えられる。</p>
                <BlockMath math="\begin{aligned} \mathrm{Gen} &: \mathbb{Z}_{26} \text{ から一様に } k \text{ を選ぶ} \\ \mathrm{Enc}_k(m) &= m + k \bmod 26 \\ \mathrm{Dec}_k(c) &= c - k \bmod 26 \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">暗号方式として最低限満たすべき条件は、正しく鍵をもっている人が、必ず平文を取り出せることです。これを正確性といいます。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (正確性)">
                <p>暗号方式 <InlineMath math="\Pi" /> が<b>正確性（correctness）</b>をもつとは、<InlineMath math="\mathrm{Gen}" /> が出力しうるすべての鍵 <InlineMath math="k" /> と、すべての平文 <InlineMath math="m \in \mathcal{M}" /> に対して、</p>
                <BlockMath math="\mathrm{Dec}_k(\mathrm{Enc}_k(m)) = m" />
                <p>が成り立つことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (ヴィジュネル暗号の正確性)">
                <p>鍵長 <InlineMath math="m" /> のヴィジュネル暗号で、<InlineMath math="n" /> 文字の平文を扱うとき、<InlineMath math="\mathcal{M} = \mathcal{C} = \mathbb{Z}_{26}^n" />、<InlineMath math="\mathcal{K} = \mathbb{Z}_{26}^m" /> で、復号は <InlineMath math="\mathrm{Dec}_k(c)_i = c_i - k_{i \bmod m}" /> である。このとき、</p>
                <BlockMath math="\mathrm{Dec}_k(\mathrm{Enc}_k(m))_i = m_i + k_{i \bmod m} - k_{i \bmod m} = m_i" />
                <p>なので、正確性を満たす。たとえば鍵語 KEY で平文 HELLO を暗号化すると、<InlineMath math="7 + 10,\ 4 + 4,\ 11 + 24,\ 11 + 10,\ 14 + 4" /> を 26 で割った余りから、暗号文 RIJVS を得る。復号すると、各文字から鍵の文字を引いて HELLO に戻る。</p>
            </ContentBox>

            <p className="leading-relaxed">正確性から、暗号化について、1 つ基本的な性質が導かれます。同じ鍵で暗号化した 2 つの平文が、同じ暗号文になることは、決してないということです。これは、暗号化が情報を失わない変換でなければならない、という当然の要請の数学的な表現です。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (暗号化の単射性)">
                <p>暗号化 <InlineMath math="\mathrm{Enc}" /> が決定的で、<InlineMath math="\Pi" /> が正確性をもつとき、各鍵 <InlineMath math="k" /> について、写像 <InlineMath math="\mathrm{Enc}_k : \mathcal{M} \to \mathcal{C}" /> は単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Enc}_k(m_1) = \mathrm{Enc}_k(m_2)" /> とする。両辺に <InlineMath math="\mathrm{Dec}_k" /> を適用すると、正確性から <InlineMath math="m_1 = \mathrm{Dec}_k(\mathrm{Enc}_k(m_1)) = \mathrm{Dec}_k(\mathrm{Enc}_k(m_2)) = m_2" /> を得る。したがって <InlineMath math="\mathrm{Enc}_k" /> は単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 1.2-3 (単射でない変換は暗号化にならない)">
                <p>文字の番号を 2 で割った余りだけを暗号文とする変換 <InlineMath math="m \mapsto m \bmod 2" /> を考える。E（番号 4）と G（番号 6）は、どちらも 0 に写る。暗号文 0 からは、E か G か、あるいは他の偶数番号の文字かが決まらないので、復号できない。Proposition 1.2-1 の対偶のとおり、単射でない変換は、暗号化として使えない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限集合上の確率</h2>

            <p className="leading-relaxed">鍵は乱数で選ぶので、鍵を知らない第三者にとって、暗号文は確率的に決まるものに見えます。この見方を扱うために、有限集合上の確率の言葉を整理します。ここで述べる内容は、高校で学ぶ確率の用語を、集合と関数の言葉で書き直したものです。</p>

            <ContentBox type="definition" title="Definition 1.2-3 (有限集合上の確率分布と確率変数)">
                <p>有限集合 <InlineMath math="\Omega" /> 上の<b>確率分布（probability distribution）</b>とは、各 <InlineMath math="\omega \in \Omega" /> に実数 <InlineMath math="P(\omega) \ge 0" /> を対応させる関数で、</p>
                <BlockMath math="\sum_{\omega \in \Omega} P(\omega) = 1" />
                <p>を満たすものである。部分集合 <InlineMath math="A \subseteq \Omega" /> を<b>事象</b>といい、その確率を <InlineMath math="\displaystyle P(A) = \sum_{\omega \in A} P(\omega)" /> と定める。<InlineMath math="P(\omega) = 1/|\Omega|" /> がすべての <InlineMath math="\omega" /> で成り立つ分布を<b>一様分布（uniform distribution）</b>という。</p>
                <p><InlineMath math="\Omega" /> 上の関数 <InlineMath math="X : \Omega \to S" /> を<b>確率変数（random variable）</b>といい、<InlineMath math="X = s" /> となる事象の確率を <InlineMath math="\Pr[X = s]" /> と書く。<InlineMath math="S" /> が実数の集合のとき、<b>期待値</b>を <InlineMath math="\displaystyle E[X] = \sum_{\omega} P(\omega) X(\omega)" /> と定める。期待値は、和についての線形性 <InlineMath math="E[X + Y] = E[X] + E[Y]" /> をもつ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (鍵を確率変数とみる)">
                <p>シーザー暗号の鍵 <InlineMath math="K" /> を、<InlineMath math="\Omega = \mathbb{Z}_{26}" /> 上の一様分布に従う確率変数とする。すなわち、各 <InlineMath math="k" /> について <InlineMath math="\Pr[K = k] = 1/26" /> である。平文を 1 文字 <InlineMath math="m = 7" />（H）に固定すると、暗号文 <InlineMath math="C = \mathrm{Enc}_K(m) = m + K" /> も確率変数で、<InlineMath math="C = c" /> となるのは <InlineMath math="K = c - 7" /> のときだけなので、各 <InlineMath math="c" /> について <InlineMath math="\Pr[C = c] = 1/26" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、暗号文の分布は、鍵の分布から決まります。一般に、鍵が一様なときの暗号文の分布は、次のように、条件を満たす鍵の個数で計算できます。この式は、§1.3 で完全秘匿性を扱うときの基本になります。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (一様な鍵のもとでの暗号文の分布)">
                <p>鍵 <InlineMath math="K" /> が <InlineMath math="\mathcal{K}" /> 上の一様分布に従い、暗号化が決定的であるとき、平文 <InlineMath math="m" /> と暗号文 <InlineMath math="c" /> について、</p>
                <BlockMath math="\Pr[\mathrm{Enc}_K(m) = c] = \frac{\bigl|\{ k \in \mathcal{K} : \mathrm{Enc}_k(m) = c \}\bigr|}{|\mathcal{K}|}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>事象 <InlineMath math="\{ \mathrm{Enc}_K(m) = c \}" /> は、鍵の集合 <InlineMath math="A = \{ k : \mathrm{Enc}_k(m) = c \}" /> に対する事象 <InlineMath math="K \in A" /> と同じである。一様分布では各鍵の確率が <InlineMath math="1/|\mathcal{K}|" /> なので、Definition 1.2-3 から、その確率は <InlineMath math="|A| / |\mathcal{K}|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 1.2-5 (1 文字のシーザー暗号の暗号文の分布)">
                <p>1 文字のシーザー暗号で、平文 <InlineMath math="m" /> と暗号文 <InlineMath math="c" /> を任意にとる。<InlineMath math="m + k \equiv c" /> となる鍵は <InlineMath math="k = c - m" /> のただ 1 つなので、Proposition 1.2-2 より <InlineMath math="\Pr[\mathrm{Enc}_K(m) = c] = 1/26" /> である。この値は、<InlineMath math="m" /> によらない。つまり、1 文字のシーザー暗号の暗号文の分布は、平文が何であっても同じである。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 1.2-5 の結果は、鍵を知らない人には、1 文字の暗号文からは、平文について何も分からないことを意味します。この性質を厳密に定式化したものが、次の節で扱う完全秘匿性です。</p>

            <ContentBox type="remark" title="ケルクホフスの原理">
                <p>暗号方式 <InlineMath math="\Pi" /> は、鍵以外のすべてを公開してよいものとして設計するのが、現代の暗号の基本です。19 世紀のケルクホフス（Kerckhoffs）が述べたこの原理には、実用上の理由があります。アルゴリズムの秘密は、多くの人が使うほど、また時間がたつほど、守りにくくなります。一方、鍵は短い乱数なので、取り替えが容易です。</p>
                <p className="mt-2">この科目の安全性の定義も、攻撃者が <InlineMath math="(\mathrm{Gen}, \mathrm{Enc}, \mathrm{Dec})" /> のすべてを知っているとして、鍵だけが秘密であるという立場をとります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、暗号方式を三つ組として定義し、正確性と、有限集合上の確率の基本的な言葉を準備しました。次の節 §1.3 では、これらを使って、「暗号文から平文について何も分からない」という条件を、完全秘匿性として定式化します。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>暗号方式は、鍵生成 Gen、暗号化 Enc、復号 Dec の三つ組で、平文空間、鍵空間、暗号文空間をもつ（Definition 1.2-1）。</li>
                    <li>正確性は、すべての鍵と平文で <InlineMath math="\mathrm{Dec}_k(\mathrm{Enc}_k(m)) = m" /> が成り立つこと。決定的な暗号化は、鍵ごとに単射になる（Definition 1.2-2、Proposition 1.2-1）。</li>
                    <li>有限集合上の確率分布、一様分布、確率変数、期待値を準備した（Definition 1.2-3）。</li>
                    <li>鍵が一様なとき、暗号文の確率は、条件を満たす鍵の個数を鍵の総数で割った値になる（Proposition 1.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
