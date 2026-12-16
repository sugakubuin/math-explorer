import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MeasuresAndBasicProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.1 で、大きさを測る集合の集まりとして <InlineMath math="\sigma" />-加法族を定めました。この節では、その上に「大きさ」を与える関数である測度を定義します。長さ・面積・確率・個数といった量に共通する性質を抜き出すと、可算加法性という1つの条件にまとまります。この条件から、単調性や連続性などの基本的な性質がすべて導かれることを見ていきます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測度の定義</h2>

            <p className="leading-relaxed">
                互いに重ならない集合を合わせると、大きさは足し算になるはずです。有限個についてだけでなく可算個についても足し算を要求するのが、測度の定義の要点です。この要請は、§1.1 で <InlineMath math="\sigma" />-加法族に可算和を許したことと対応しています。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (測度と測度空間)">
                <p><InlineMath math="(X, \mathcal{A})" /> を可測空間とする。関数 <InlineMath math="\mu: \mathcal{A} \to [0, \infty]" /> が次の2条件を満たすとき、<InlineMath math="\mu" /> を <InlineMath math="(X, \mathcal{A})" /> 上の<b>測度（measure）</b>という。</p>
                <p>(1) <InlineMath math="\mu(\emptyset) = 0" /> である。</p>
                <p>(2) 互いに素な <InlineMath math="A_1, A_2, \dots \in \mathcal{A}" /> について次が成り立つ。</p>
                <BlockMath math="\mu\Bigl(\bigcup_{n=1}^\infty A_n\Bigr) = \sum_{n=1}^\infty \mu(A_n)" />
                <p>条件 (2) を<b>可算加法性（<InlineMath math="\sigma" />-加法性、完全加法性、countable additivity）</b>という。3つ組 <InlineMath math="(X, \mathcal{A}, \mu)" /> を<b>測度空間（measure space）</b>という。右辺の和は <InlineMath math="[0, \infty]" /> の中で考え、和の値は項の順序によらない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (数え上げ測度とディラック測度)">
                <p>(1) 任意の集合 <InlineMath math="X" /> と <InlineMath math="\mathcal{A} = 2^X" /> について、<InlineMath math="\mu(A)" /> を <InlineMath math="A" /> の元の個数（無限集合なら <InlineMath math="\infty" />）とする。これを<b>数え上げ測度（counting measure）</b>という。<InlineMath math="\mu(\emptyset) = 0" /> は明らかである。互いに素な <InlineMath math="A_n" /> について、すべて有限集合で個数の和が有限ならば、和集合の元の個数は個数の和に等しい。ある <InlineMath math="A_n" /> が無限集合であるか、個数の和が発散するならば、和集合は無限集合であり、両辺とも <InlineMath math="\infty" /> である。</p>
                <p>(2) 点 <InlineMath math="x_0 \in X" /> を固定し、<InlineMath math="x_0 \in A" /> のとき <InlineMath math="\delta_{x_0}(A) = 1" />、<InlineMath math="x_0 \notin A" /> のとき <InlineMath math="\delta_{x_0}(A) = 0" /> とする。これを<b>ディラック測度（Dirac measure）</b>という。互いに素な <InlineMath math="A_n" /> のうち <InlineMath math="x_0" /> を含むものは高々1つなので、右辺の和は <InlineMath math="x_0 \in \bigcup A_n" /> のとき <InlineMath math="1" />、そうでなければ <InlineMath math="0" /> であり、左辺と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                測度は値 <InlineMath math="\infty" /> をとりえます。全体の大きさが有限かどうか、あるいは有限な部分に分けられるかどうかで、後の定理の成り立ち方が変わります。そのための用語を準備します。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.2-2 (有限測度・確率測度・<InlineMath math="\sigma" />-有限測度)</span>}>
                <p><InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とする。</p>
                <p>(1) <InlineMath math="\mu(X) < \infty" /> のとき、<InlineMath math="\mu" /> を<b>有限測度（finite measure）</b>という。</p>
                <p>(2) <InlineMath math="\mu(X) = 1" /> のとき、<InlineMath math="\mu" /> を<b>確率測度（probability measure）</b>といい、<InlineMath math="(X, \mathcal{A}, \mu)" /> を<b>確率空間</b>という。</p>
                <p>(3) <InlineMath math="\displaystyle X = \bigcup_{n=1}^\infty X_n" />、<InlineMath math="\mu(X_n) < \infty" /> となる <InlineMath math="X_n \in \mathcal{A}" /> があるとき、<InlineMath math="\mu" /> を <b><InlineMath math="\sigma" />-有限測度（<InlineMath math="\sigma" />-finite measure）</b>という。<InlineMath math="X_n" /> は増大列にとり直せる（<InlineMath math="X_1 \cup \dots \cup X_n" /> を考えればよい）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (各種の測度の比較)">
                <p>(1) <InlineMath math="\mathbb{N}" /> 上の数え上げ測度は <InlineMath math="\mu(\mathbb{N}) = \infty" /> なので有限でないが、<InlineMath math="X_n = \{1, \dots, n\}" /> をとれば <InlineMath math="\sigma" />-有限である。</p>
                <p>(2) 非可算集合 <InlineMath math="X" /> 上の数え上げ測度は <InlineMath math="\sigma" />-有限でない。<InlineMath math="\mu(X_n) < \infty" /> ならば <InlineMath math="X_n" /> は有限集合であり、有限集合の可算和は可算なので <InlineMath math="X" /> を覆えないからである。</p>
                <p>(3) <InlineMath math="p_n \ge 0" />、<InlineMath math="\displaystyle \sum_n p_n = 1" /> とし、<InlineMath math="A \subset \mathbb{N}" /> について <InlineMath math="\displaystyle \mu(A) = \sum_{n \in A} p_n" /> とおく。互いに素な <InlineMath math="A_k" /> について、非負項級数は項の並べ替えやまとめ方によらず同じ和をもつので</p>
                <BlockMath math="\mu\Bigl(\bigcup_k A_k\Bigr) = \sum_k \sum_{n \in A_k} p_n = \sum_k \mu(A_k)" />
                <p>が成り立ち、<InlineMath math="\mu" /> は確率測度である。たとえば <InlineMath math="p_n = 2^{-n}" /> とすると、偶数全体の確率は <InlineMath math="\displaystyle \sum_{m \ge 1} 4^{-m} = 1/3" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本的性質</h2>

            <p className="leading-relaxed">
                長さや面積について当たり前に使っている性質が、可算加法性だけから導かれることを確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (有限加法性・単調性・劣加法性)">
                <p><InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とし、集合はすべて <InlineMath math="\mathcal{A}" /> の元とする。</p>
                <p>(1) 互いに素な <InlineMath math="A_1, \dots, A_n" /> について <InlineMath math="\mu(A_1 \cup \dots \cup A_n) = \mu(A_1) + \dots + \mu(A_n)" />（有限加法性）。</p>
                <p>(2) <InlineMath math="A \subset B" /> ならば <InlineMath math="\mu(A) \le \mu(B)" />（単調性）。さらに <InlineMath math="\mu(A) < \infty" /> ならば <InlineMath math="\mu(B \setminus A) = \mu(B) - \mu(A)" />。</p>
                <p>(3) 任意の <InlineMath math="A_1, A_2, \dots" /> について次が成り立つ（可算劣加法性（れつかほうせい））。</p>
                <BlockMath math="\mu\Bigl(\bigcup_{n=1}^\infty A_n\Bigr) \le \sum_{n=1}^\infty \mu(A_n)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A_k = \emptyset" />（<InlineMath math="k > n" />）とおくと、<InlineMath math="A_1, A_2, \dots" /> は互いに素であり、<InlineMath math="\mu(\emptyset) = 0" /> と可算加法性から主張が従う。</p>
                <p>(2) <InlineMath math="B = A \cup (B \setminus A)" /> は互いに素な和なので、(1) より <InlineMath math="\mu(B) = \mu(A) + \mu(B \setminus A) \ge \mu(A)" /> である。<InlineMath math="\mu(A) < \infty" /> ならば、両辺から <InlineMath math="\mu(A)" /> を引ける。</p>
                <p>(3) <InlineMath math="B_1 = A_1" />、<InlineMath math="B_n = A_n \setminus (A_1 \cup \dots \cup A_{n-1})" />（<InlineMath math="n \ge 2" />）とおく。<InlineMath math="B_n" /> は可測で互いに素であり、<InlineMath math="B_n \subset A_n" />、<InlineMath math="\bigcup B_n = \bigcup A_n" /> を満たす。実際、<InlineMath math="x \in \bigcup A_n" /> ならば <InlineMath math="x \in A_n" /> となる最小の <InlineMath math="n" /> について <InlineMath math="x \in B_n" /> である。可算加法性と (2) より</p>
                <BlockMath math="\mu\Bigl(\bigcup_n A_n\Bigr) = \sum_n \mu(B_n) \le \sum_n \mu(A_n)" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                劣加法性で等号が成り立たないのは、集合が重なっている場合です。重なった部分を二重に数えるからです。
            </p>

            <ContentBox type="example" title="Example 1.2-3 (劣加法性の等号不成立)">
                <p><InlineMath math="\mathbb{N}" /> 上の数え上げ測度 <InlineMath math="\mu" /> で、<InlineMath math="A_1 = \{1, 2\}" />、<InlineMath math="A_2 = \{2, 3\}" /> とする。<InlineMath math="A_1 \cup A_2 = \{1, 2, 3\}" /> であるから</p>
                <BlockMath math="\mu(A_1 \cup A_2) = 3 < 4 = \mu(A_1) + \mu(A_2)" />
                <p>であり、差の <InlineMath math="1" /> は共通部分 <InlineMath math="\{2\}" /> の個数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次の定理は、測度が集合列の単調な極限と交換できることを主張します。測度論のあらゆる極限定理の出発点です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (測度の連続性)">
                <p><InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とする。</p>
                <p>(1) <InlineMath math="A_1 \subset A_2 \subset \cdots" /> ならば次が成り立つ（下からの連続性）。</p>
                <BlockMath math="\mu\Bigl(\bigcup_{n=1}^\infty A_n\Bigr) = \lim_{n \to \infty} \mu(A_n)" />
                <p>(2) <InlineMath math="B_1 \supset B_2 \supset \cdots" /> かつ <InlineMath math="\mu(B_1) < \infty" /> ならば次が成り立つ（上からの連続性）。</p>
                <BlockMath math="\mu\Bigl(\bigcap_{n=1}^\infty B_n\Bigr) = \lim_{n \to \infty} \mu(B_n)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A_0 = \emptyset" />、<InlineMath math="D_n = A_n \setminus A_{n-1}" /> とおくと、<InlineMath math="D_n" /> は互いに素で <InlineMath math="A_n = D_1 \cup \dots \cup D_n" />、<InlineMath math="\bigcup A_n = \bigcup D_n" /> である。可算加法性と有限加法性より</p>
                <BlockMath math="\begin{aligned} \mu\Bigl(\bigcup_n A_n\Bigr) &= \sum_{k=1}^\infty \mu(D_k) = \lim_{n \to \infty} \sum_{k=1}^n \mu(D_k) \\ &= \lim_{n \to \infty} \mu(A_n) \end{aligned}" />
                <p>である。</p>
                <p>(2) <InlineMath math="A_n = B_1 \setminus B_n" /> は増大列で、<InlineMath math="\bigcup A_n = B_1 \setminus \bigcap B_n" /> である。<InlineMath math="\mu(B_1) < \infty" /> より各 <InlineMath math="\mu(B_n)" /> は有限であり、Proposition 1.2-1 (2) から <InlineMath math="\mu(A_n) = \mu(B_1) - \mu(B_n)" /> である。(1) を適用すると</p>
                <BlockMath math="\mu(B_1) - \mu\Bigl(\bigcap_n B_n\Bigr) = \mu(B_1) - \lim_{n \to \infty} \mu(B_n)" />
                <p>となり、有限な <InlineMath math="\mu(B_1)" /> を引けば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) で仮定した <InlineMath math="\mu(B_1) < \infty" /> は、証明で引き算をするために使いました。この仮定は外せません。
            </p>

            <ContentBox type="example" title="Example 1.2-4 (有限性の仮定が必要な例)">
                <p><InlineMath math="\mathbb{N}" /> 上の数え上げ測度で <InlineMath math="B_n = \{n, n + 1, n + 2, \dots\}" /> とする。<InlineMath math="B_n" /> は減少列で、どの自然数 <InlineMath math="m" /> も <InlineMath math="B_{m+1}" /> に属さないので <InlineMath math="\bigcap B_n = \emptyset" /> である。しかし各 <InlineMath math="B_n" /> は無限集合なので <InlineMath math="\mu(B_n) = \infty" /> であり、</p>
                <BlockMath math="\lim_{n \to \infty} \mu(B_n) = \infty \neq 0 = \mu\Bigl(\bigcap_n B_n\Bigr)" />
                <p>となる。ある <InlineMath math="n_0" /> で <InlineMath math="\mu(B_{n_0}) < \infty" /> となれば、<InlineMath math="B_{n_0}" /> から始めて Theorem 1.2-1 (2) が使えるが、この例ではそのような <InlineMath math="n_0" /> がない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">零集合と測度の一意性</h2>

            <p className="leading-relaxed">
                測度が <InlineMath math="0" /> の集合は「無視できる集合」です。積分では、こうした集合の上で関数をどう変えても値が変わりません（第3章）。そこで、零集合を除いて成り立つ性質を表す言葉を用意します。
            </p>

            <ContentBox type="definition" title="Definition 1.2-3 (零集合とほとんど至るところ)">
                <p><InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とする。<InlineMath math="\mu(N) = 0" /> となる <InlineMath math="N \in \mathcal{A}" /> を<b>零集合（null set）</b>という。点 <InlineMath math="x" /> に関する性質 <InlineMath math="P(x)" /> について、ある零集合 <InlineMath math="N" /> があって <InlineMath math="x \notin N" /> ならば <InlineMath math="P(x)" /> が成り立つとき、<InlineMath math="P" /> は<b>ほとんど至るところ（a.e.、almost everywhere）</b>成り立つという。<InlineMath math="\mu" /> を明示して <InlineMath math="\mu" />-a.e. とも書く。確率空間では<b>ほとんど確実に（a.s.、almost surely）</b>ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-5 (ディラック測度の零集合)">
                <p><InlineMath math="(\mathbb{R}, \mathcal{B}(\mathbb{R}), \delta_0)" /> を考える。ボレル集合 <InlineMath math="N" /> が零集合であることと、<InlineMath math="0 \notin N" /> であることは同値である。したがって関数 <InlineMath math="f, g: \mathbb{R} \to \mathbb{R}" /> について、<InlineMath math="f(0) = g(0)" /> ならば <InlineMath math="\{f \neq g\} \subset \mathbb{R} \setminus \{0\}" /> であり、<InlineMath math="f = g" /> <InlineMath math="\delta_0" />-a.e. である。たとえば <InlineMath math="f(x) = x^2" /> と <InlineMath math="g(x) = \sin x" /> は <InlineMath math="\delta_0" /> に関しては a.e. で等しい。ほとんど至るところという言葉は、測度によって意味が大きく変わる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、測度がどこまでの情報で決まるかを考えます。測度を構成するときは区間のような簡単な集合に値を指定するので、それで測度が一つに決まるかどうかが問題になります。§1.1 の <InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理がここで役に立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (測度の一意性)">
                <p><InlineMath math="\mathcal{P}" /> を <InlineMath math="X" /> 上の <InlineMath math="\pi" /> 系とし、<InlineMath math="\mu, \nu" /> を <InlineMath math="(X, \sigma(\mathcal{P}))" /> 上の測度とする。次の2条件を仮定する。</p>
                <p>(1) すべての <InlineMath math="P \in \mathcal{P}" /> について <InlineMath math="\mu(P) = \nu(P)" /> である。</p>
                <p>(2) <InlineMath math="\mathcal{P}" /> の元の増大列 <InlineMath math="P_1 \subset P_2 \subset \cdots" /> で、<InlineMath math="\bigcup P_n = X" />、<InlineMath math="\mu(P_n) < \infty" /> を満たすものがある。</p>
                <p>このとき <InlineMath math="\sigma(\mathcal{P})" /> 上で <InlineMath math="\mu = \nu" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> を固定し、次の集合族を考える。</p>
                <BlockMath math="\mathcal{D}_n = \{A \in \sigma(\mathcal{P}) \mid \mu(A \cap P_n) = \nu(A \cap P_n)\}" />
                <p><InlineMath math="\mathcal{D}_n" /> が <InlineMath math="\lambda" /> 系であることを確かめる。<InlineMath math="X \cap P_n = P_n" /> なので (1) より <InlineMath math="X \in \mathcal{D}_n" /> である。<InlineMath math="A \subset B" />、<InlineMath math="A, B \in \mathcal{D}_n" /> とすると、<InlineMath math="(B \setminus A) \cap P_n = (B \cap P_n) \setminus (A \cap P_n)" /> であり、各項の測度は <InlineMath math="\mu(P_n) = \nu(P_n) < \infty" /> 以下で有限なので、Proposition 1.2-1 (2) より</p>
                <BlockMath math="\begin{aligned} \mu((B \setminus A) \cap P_n) &= \mu(B \cap P_n) - \mu(A \cap P_n) \\ &= \nu(B \cap P_n) - \nu(A \cap P_n) \\ &= \nu((B \setminus A) \cap P_n) \end{aligned}" />
                <p>である。増大列 <InlineMath math="A_k \in \mathcal{D}_n" /> については、<InlineMath math="A_k \cap P_n" /> も増大列なので、Theorem 1.2-1 (1) より両辺の極限をとって <InlineMath math="\bigcup A_k \in \mathcal{D}_n" /> を得る。</p>
                <p><InlineMath math="P \in \mathcal{P}" /> ならば <InlineMath math="P \cap P_n \in \mathcal{P}" />（<InlineMath math="\pi" /> 系）なので、(1) より <InlineMath math="P \in \mathcal{D}_n" /> である。よって <InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理（Theorem 1.1-1）より <InlineMath math="\sigma(\mathcal{P}) \subset \mathcal{D}_n" /> である。</p>
                <p>最後に <InlineMath math="A \in \sigma(\mathcal{P})" /> をとる。<InlineMath math="A \cap P_n" /> は <InlineMath math="A" /> に増加するので、Theorem 1.2-1 (1) より</p>
                <BlockMath math="\mu(A) = \lim_{n \to \infty} \mu(A \cap P_n) = \lim_{n \to \infty} \nu(A \cap P_n) = \nu(A)" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理の典型的な応用として、<InlineMath math="\mathbb{R}" /> 上の有限測度は半直線上の値だけで決まることを確かめます。確率論で、分布が分布関数で決まるという事実の根拠です。
            </p>

            <ContentBox type="example" title="Example 1.2-6 (分布関数による決定)">
                <p><InlineMath math="\mu, \nu" /> を <InlineMath math="(\mathbb{R}, \mathcal{B}(\mathbb{R}))" /> 上の有限測度とし、すべての <InlineMath math="a \in \mathbb{R}" /> で <InlineMath math="\mu((-\infty, a]) = \nu((-\infty, a])" /> が成り立つとする。<InlineMath math="\mathcal{P}" /> を半直線 <InlineMath math="(-\infty, a]" /> 全体と空集合からなる族とすると、Example 1.1-8 (1) より <InlineMath math="\mathcal{P}" /> は <InlineMath math="\pi" /> 系である。</p>
                <BlockMath math="(a, b] = (-\infty, b] \setminus (-\infty, a]" />
                <p>より <InlineMath math="\sigma(\mathcal{P})" /> は半開区間をすべて含むので、Proposition 1.1-3 から <InlineMath math="\sigma(\mathcal{P}) = \mathcal{B}(\mathbb{R})" /> である。<InlineMath math="P_n = (-\infty, n]" /> は <InlineMath math="\mathbb{R}" /> に増加し、<InlineMath math="\mu(P_n) \le \mu(\mathbb{R}) < \infty" /> である。Theorem 1.2-2 より、<InlineMath math="\mu" /> と <InlineMath math="\nu" /> はすべてのボレル集合上で一致する。たとえば <InlineMath math="\displaystyle \mu(\{a\}) = \lim_n \mu((a - 1/n, a])" /> も半直線上の値から計算できる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                測度の連続性は、確率論では事象の極限と確率の極限の交換として頻繁に使われます。
            </p>

            <ContentBox type="remark" title="測度の連続性と確率論">
                <p>確率空間では <InlineMath math="\mu(X) = 1" /> なので、Theorem 1.2-1 の上からの連続性は無条件に使えます。たとえば「コインを投げ続けて、いつまでも表が出ない」という事象は、「最初の <InlineMath math="n" /> 回がすべて裏」という事象の減少列の共通部分であり、その確率は <InlineMath math="\lim 2^{-n} = 0" /> と計算できます。このように、無限回の試行に関わる事象の確率を有限回の試行の確率の極限として求められることが、コルモゴロフが測度論の上に確率論を築いた（1933年）ことの大きな利点です（確率論）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「測度の定義と基本的性質」を学びました。大切な点を次に整理します。続く §1.3 では「外測度と可測性」に進みます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>測度は空集合で <InlineMath math="0" /> をとる可算加法的な <InlineMath math="[0, \infty]" /> 値関数である。</li>
                    <li>可算加法性から、有限加法性、単調性、可算劣加法性が従う。</li>
                    <li>測度は増大列について下から連続であり、測度有限な集合から始まる減少列について上から連続である。</li>
                    <li>零集合を除いて成り立つ性質を「ほとんど至るところ（a.e.）」成り立つという。</li>
                    <li><InlineMath math="\pi" /> 系の上で一致し、その上で <InlineMath math="\sigma" />-有限な2つの測度は、生成される <InlineMath math="\sigma" />-加法族の上で一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
