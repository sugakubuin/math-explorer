import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SigmaAlgebras() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                測度論の目的は、集合の「大きさ」を厳密に定義し、それに基づいて積分を構成することです。リーマン積分は区間の分割に基づいていましたが、極限操作との相性に限界がありました。ルベーグ積分では、まず「どのような集合の大きさを測るのか」を決め、その集合の集まりに大きさを与えます。§1.5 で見るように、実数直線のすべての部分集合に矛盾なく長さを与えることはできません。そこでこの節では、大きさを測る集合の集まりがもつべき性質を定式化します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限加法族と <InlineMath math="\sigma" />-加法族</h2>

            <p className="leading-relaxed">
                ある集合の大きさが測れるなら、その補集合の大きさも測れるはずです。2つの集合の大きさが測れるなら、それらを合わせた集合の大きさも測れるはずです。この「有限回の集合演算で閉じている」という要請を集合族の言葉で書いたものが、次の有限加法族です。以下、集合 <InlineMath math="X" /> の部分集合全体を <b>べき集合（power set）</b>と呼び、<InlineMath math="2^X" />、<InlineMath math="P(X)" />、<InlineMath math="\mathfrak{P}(X)" /> などと書きます。本サイトでは <InlineMath math="2^X" /> を用います。また、<InlineMath math="A^c = X \setminus A" /> は補集合です。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (有限加法族)">
                <p>集合 <InlineMath math="X" /> の部分集合の族 <InlineMath math="\mathcal{A} \subset 2^X" /> が次の3条件を満たすとき、<InlineMath math="\mathcal{A}" /> を <InlineMath math="X" /> 上の<b>有限加法族（集合代数、集合体、algebra of sets）</b>という。</p>
                <p>(1) <InlineMath math="X \in \mathcal{A}" /> である。</p>
                <p>(2) <InlineMath math="A \in \mathcal{A}" /> ならば <InlineMath math="A^c \in \mathcal{A}" /> である。</p>
                <p>(3) <InlineMath math="A, B \in \mathcal{A}" /> ならば <InlineMath math="A \cup B \in \mathcal{A}" /> である。</p>
                <p>帰納法により、有限加法族は有限個の和集合について閉じている。また <InlineMath math="A \cap B = (A^c \cup B^c)^c" /> より、有限個の共通部分についても閉じている。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (半開区間の有限和)">
                <p><InlineMath math="X = \mathbb{R}" /> とし、次の形の区間を「半開区間」と呼ぶ（<InlineMath math="a < b" />）。</p>
                <BlockMath math="(a, b], \quad (a, \infty), \quad (-\infty, b], \quad (-\infty, \infty)" />
                <p>有限個（0個を含む）の互いに素な半開区間の和集合全体を <InlineMath math="\mathcal{A}_0" /> とする。<InlineMath math="\mathcal{A}_0" /> が有限加法族であることを確かめる。</p>
                <p>2つの半開区間の共通部分は空集合か半開区間である。たとえば <InlineMath math="(a, b] \cap (c, d] = (\max\{a, c\}, \min\{b, d\}]" />（空でなければ）である。したがって <InlineMath math="\mathcal{A}_0" /> の2つの元の共通部分は、半開区間どうしの共通部分を並べたものであり、再び <InlineMath math="\mathcal{A}_0" /> に属する。また、1つの半開区間の補集合は、たとえば</p>
                <BlockMath math="(a, b]^c = (-\infty, a] \cup (b, \infty)" />
                <p>のように高々2つの互いに素な半開区間の和である。<InlineMath math="I_1 \cup \dots \cup I_k" /> の補集合は <InlineMath math="I_1^c \cap \dots \cap I_k^c" /> であり、共通部分で閉じていることから <InlineMath math="\mathcal{A}_0" /> に属する。<InlineMath math="\mathbb{R} \in \mathcal{A}_0" /> であり、和集合は <InlineMath math="A \cup B = (A^c \cap B^c)^c" /> と書けるので、<InlineMath math="\mathcal{A}_0" /> は有限加法族である。</p>
                <p>一方、<InlineMath math="\displaystyle (0, 1) = \bigcup_{n \ge 2} (0, 1 - 1/n]" /> は可算個の半開区間の和であるが、<InlineMath math="\mathcal{A}_0" /> に属さない。実際、<InlineMath math="(0, 1)" /> が有限個の互いに素な半開区間の和ならば、それらは有界であるから <InlineMath math="(a_i, b_i]" /> の形であり、<InlineMath math="(0, 1)" /> の上限 <InlineMath math="1" /> は右端点の最大値 <InlineMath math="b_i" /> に等しい。すると <InlineMath math="1 = b_i \in (a_i, b_i] \subset (0, 1)" /> となり矛盾する。よって <InlineMath math="\mathcal{A}_0" /> は可算個の和集合について閉じていない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.1-1 が示すように、有限加法族では極限操作がうまくいきません。解析学では、集合の列の和集合や共通部分を自由に扱いたい場面がつねに現れます。そこで、条件 (3) を可算個の和集合に強めます。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.1-2 (<InlineMath math="\sigma" />-加法族と可測空間)</span>}>
                <p>集合族 <InlineMath math="\mathcal{A} \subset 2^X" /> が次の3条件を満たすとき、<InlineMath math="\mathcal{A}" /> を <InlineMath math="X" /> 上の<b><InlineMath math="\sigma" />-加法族（完全加法族、<InlineMath math="\sigma" />-代数、<InlineMath math="\sigma" />-algebra、<InlineMath math="\sigma" />-field）</b>という。</p>
                <p>(1) <InlineMath math="X \in \mathcal{A}" /> である。</p>
                <p>(2) <InlineMath math="A \in \mathcal{A}" /> ならば <InlineMath math="A^c \in \mathcal{A}" /> である。</p>
                <p>(3) <InlineMath math="A_1, A_2, \dots \in \mathcal{A}" /> ならば <InlineMath math="\displaystyle \bigcup_{n=1}^\infty A_n \in \mathcal{A}" /> である。</p>
                <p>集合 <InlineMath math="X" /> と <InlineMath math="X" /> 上の <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{A}" /> の組 <InlineMath math="(X, \mathcal{A})" /> を<b>可測空間（measurable space）</b>といい、<InlineMath math="\mathcal{A}" /> の元を<b>可測集合（measurable set）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.1-2 (基本的な <InlineMath math="\sigma" />-加法族)</span>}>
                <p>(1) <InlineMath math="\{\emptyset, X\}" /> は <InlineMath math="\sigma" />-加法族であり、<InlineMath math="X" /> 上の <InlineMath math="\sigma" />-加法族のうち最小のものである。</p>
                <p>(2) べき集合 <InlineMath math="2^X" /> は <InlineMath math="\sigma" />-加法族であり、最大のものである。</p>
                <p>(3) 集合 <InlineMath math="A \subset X" /> で、<InlineMath math="A" /> と <InlineMath math="A^c" /> の少なくとも一方が可算（有限を含む）であるもの全体を <InlineMath math="\mathcal{C}" /> とする。これを<b>可算・補可算 <InlineMath math="\sigma" />-加法族（countable–cocountable <InlineMath math="\sigma" />-algebra）</b>という。<InlineMath math="X^c = \emptyset" /> は可算なので <InlineMath math="X \in \mathcal{C}" /> であり、条件「<InlineMath math="A" /> と <InlineMath math="A^c" /> の一方が可算」は <InlineMath math="A" /> と <InlineMath math="A^c" /> について対称なので補集合で閉じている。<InlineMath math="A_n \in \mathcal{C}" /> とする。すべての <InlineMath math="A_n" /> が可算ならば、可算集合の可算和として <InlineMath math="\bigcup A_n" /> は可算である。ある <InlineMath math="A_m" /> について <InlineMath math="A_m^c" /> が可算ならば、</p>
                <BlockMath math="\Bigl(\bigcup_n A_n\Bigr)^c \subset A_m^c" />
                <p>より補集合が可算である。いずれの場合も <InlineMath math="\bigcup A_n \in \mathcal{C}" /> である。<InlineMath math="X" /> が可算ならば <InlineMath math="\mathcal{C} = 2^X" /> であり、<InlineMath math="X = \mathbb{R}" /> ならば、たとえば <InlineMath math="[0, 1]" /> は <InlineMath math="\mathcal{C}" /> に属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\sigma" />-加法族の定義には和集合と補集合しか書かれていませんが、そこから多くの演算で閉じていることが従います。特に、集合列の極限にあたる上極限集合・下極限集合を扱えることが重要です。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.1-1 (<InlineMath math="\sigma" />-加法族の基本性質)</span>}>
                <p><InlineMath math="\mathcal{A}" /> を <InlineMath math="X" /> 上の <InlineMath math="\sigma" />-加法族とし、<InlineMath math="A, B, A_1, A_2, \dots \in \mathcal{A}" /> とする。このとき次が成り立つ。</p>
                <p>(1) <InlineMath math="\emptyset \in \mathcal{A}" /> であり、<InlineMath math="\mathcal{A}" /> は有限加法族である。</p>
                <p>(2) <InlineMath math="\displaystyle \bigcap_{n=1}^\infty A_n \in \mathcal{A}" /> であり、<InlineMath math="A \setminus B \in \mathcal{A}" /> である。</p>
                <p>(3) 次の上極限集合と下極限集合は <InlineMath math="\mathcal{A}" /> に属する。</p>
                <BlockMath math="\begin{aligned} \limsup_{n \to \infty} A_n &= \bigcap_{n=1}^\infty \bigcup_{k=n}^\infty A_k, \\ \liminf_{n \to \infty} A_n &= \bigcup_{n=1}^\infty \bigcap_{k=n}^\infty A_k \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\emptyset = X^c \in \mathcal{A}" /> である。<InlineMath math="A_1 = A" />、<InlineMath math="A_2 = B" />、<InlineMath math="A_n = \emptyset" />（<InlineMath math="n \ge 3" />）とすれば <InlineMath math="A \cup B = \bigcup A_n \in \mathcal{A}" /> となるので、<InlineMath math="\mathcal{A}" /> は有限加法族である。</p>
                <p>(2) ド・モルガンの法則より</p>
                <BlockMath math="\bigcap_{n=1}^\infty A_n = \Bigl(\bigcup_{n=1}^\infty A_n^c\Bigr)^c" />
                <p>であり、右辺は補集合と可算和だけで作られているので <InlineMath math="\mathcal{A}" /> に属する。また <InlineMath math="A \setminus B = A \cap B^c" /> は (1) より <InlineMath math="\mathcal{A}" /> に属する。</p>
                <p>(3) 各 <InlineMath math="n" /> について <InlineMath math="\displaystyle \bigcup_{k \ge n} A_k \in \mathcal{A}" /> であり、その可算個の共通部分は (2) より <InlineMath math="\mathcal{A}" /> に属する。下極限集合も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                上極限集合は「無限個の <InlineMath math="A_k" /> に属する点」の集合、下極限集合は「有限個を除くすべての <InlineMath math="A_k" /> に属する点」の集合です。具体的に計算してみます。
            </p>

            <ContentBox type="example" title="Example 1.1-3 (極限集合の計算)">
                <p><InlineMath math="n" /> が偶数のとき <InlineMath math="A_n = [0, 1]" />、奇数のとき <InlineMath math="A_n = [1, 2]" /> とする。各 <InlineMath math="n" /> について <InlineMath math="\displaystyle \bigcup_{k \ge n} A_k = [0, 2]" />、<InlineMath math="\displaystyle \bigcap_{k \ge n} A_k = [0, 1] \cap [1, 2] = \{1\}" /> であるから、</p>
                <BlockMath math="\limsup_{n \to \infty} A_n = [0, 2], \quad \liminf_{n \to \infty} A_n = \{1\}" />
                <p>となる。点 <InlineMath math="1/2" /> は偶数番目のすべての <InlineMath math="A_n" /> に属するので上極限集合に属するが、奇数番目の <InlineMath math="A_n" /> には属さないので下極限集合には属さない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\sigma" />-加法族の生成</h2>

            <p className="leading-relaxed">
                実際には、<InlineMath math="\sigma" />-加法族を元ごとに書き下すことはほとんどできません。代わりに、「この集合たちは可測であってほしい」という集合族 <InlineMath math="\mathcal{E}" /> を指定し、それを含む最小の <InlineMath math="\sigma" />-加法族を考えます。その存在を保証するのが次の命題です。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.1-2 (<InlineMath math="\sigma" />-加法族の共通部分)</span>}>
                <p><InlineMath math="\{\mathcal{A}_\lambda\}_{\lambda \in \Lambda}" /> を <InlineMath math="X" /> 上の <InlineMath math="\sigma" />-加法族の空でない族とする（<InlineMath math="\Lambda" /> は非可算でもよい）。このとき <InlineMath math="\displaystyle \bigcap_{\lambda} \mathcal{A}_\lambda" /> は <InlineMath math="\sigma" />-加法族である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \mathcal{A} = \bigcap_\lambda \mathcal{A}_\lambda" /> とおく。各 <InlineMath math="\lambda" /> について <InlineMath math="X \in \mathcal{A}_\lambda" /> であるから <InlineMath math="X \in \mathcal{A}" /> である。<InlineMath math="A \in \mathcal{A}" /> ならば、各 <InlineMath math="\lambda" /> について <InlineMath math="A \in \mathcal{A}_\lambda" /> であり、<InlineMath math="\mathcal{A}_\lambda" /> は <InlineMath math="\sigma" />-加法族なので <InlineMath math="A^c \in \mathcal{A}_\lambda" /> である。よって <InlineMath math="A^c \in \mathcal{A}" /> である。<InlineMath math="A_n \in \mathcal{A}" /> の可算和についても、各 <InlineMath math="\mathcal{A}_\lambda" /> で <InlineMath math="\bigcup A_n \in \mathcal{A}_\lambda" /> であるから <InlineMath math="\bigcup A_n \in \mathcal{A}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                与えられた集合族 <InlineMath math="\mathcal{E}" /> を含む <InlineMath math="\sigma" />-加法族は少なくとも1つ（べき集合 <InlineMath math="2^X" />）あるので、それらすべての共通部分をとることができます。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.1-3 (生成された <InlineMath math="\sigma" />-加法族)</span>}>
                <p>集合族 <InlineMath math="\mathcal{E} \subset 2^X" /> を含む <InlineMath math="X" /> 上のすべての <InlineMath math="\sigma" />-加法族の共通部分を <InlineMath math="\sigma(\mathcal{E})" /> と書き、<InlineMath math="\mathcal{E}" /> から<b>生成された <InlineMath math="\sigma" />-加法族（<InlineMath math="\sigma" />-algebra generated by <InlineMath math="\mathcal{E}" />）</b>という。Proposition 1.1-2 より <InlineMath math="\sigma(\mathcal{E})" /> は <InlineMath math="\sigma" />-加法族であり、<InlineMath math="\mathcal{E}" /> を含む <InlineMath math="\sigma" />-加法族のうち最小のものである。<InlineMath math="\mathcal{E}" /> を <InlineMath math="\sigma(\mathcal{E})" /> の<b>生成系</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (有限集合での生成)">
                <p><InlineMath math="X = \{1, 2, 3, 4\}" />、<InlineMath math="\mathcal{E} = \{\{1\}, \{1, 2\}\}" /> とする。<InlineMath math="\sigma(\mathcal{E})" /> は <InlineMath math="\{1\}" /> と <InlineMath math="\{1, 2\}" /> を含むので、差 <InlineMath math="\{2\} = \{1, 2\} \setminus \{1\}" /> と補集合 <InlineMath math="\{3, 4\} = \{1, 2\}^c" /> も含む。<InlineMath math="X" /> は互いに素な3つの集合</p>
                <BlockMath math="\{1\}, \quad \{2\}, \quad \{3, 4\}" />
                <p>に分割され、これらの和集合として表せる集合全体 <InlineMath math="\mathcal{D}" /> は <InlineMath math="2^3 = 8" /> 個の元からなる。<InlineMath math="\mathcal{D}" /> は補集合と和集合で閉じているので <InlineMath math="\sigma" />-加法族であり、<InlineMath math="\mathcal{E}" /> を含む。一方 <InlineMath math="\sigma(\mathcal{E})" /> は3つの集合を含むので <InlineMath math="\mathcal{D} \subset \sigma(\mathcal{E})" /> である。最小性から <InlineMath math="\sigma(\mathcal{E}) = \mathcal{D}" /> である。たとえば <InlineMath math="\{1, 3\} \notin \sigma(\mathcal{E})" /> であり、<InlineMath math="3" /> と <InlineMath math="4" /> はこの <InlineMath math="\sigma" />-加法族では区別できない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-5 (1点集合からの生成)">
                <p><InlineMath math="X" /> を非可算集合とし、1点集合全体 <InlineMath math="\mathcal{E} = \{\{x\} \mid x \in X\}" /> を考える。Example 1.1-2 (3) の可算・補可算 <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{C}" /> は <InlineMath math="\mathcal{E}" /> を含むので、<InlineMath math="\sigma(\mathcal{E}) \subset \mathcal{C}" /> である。逆に、可算集合 <InlineMath math="A" /> は1点集合の可算和なので <InlineMath math="\sigma(\mathcal{E})" /> に属し、補集合が可算な集合も <InlineMath math="\sigma(\mathcal{E})" /> に属する。よって <InlineMath math="\sigma(\mathcal{E}) = \mathcal{C}" /> である。1点集合をすべて可測にしても、それだけでは <InlineMath math="[0, 1]" /> のような集合は可測にならない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ボレル集合族</h2>

            <p className="leading-relaxed">
                位相空間では、開集合を可測にしたいのは自然な要請です。連続関数の性質は開集合で記述されるからです（位相空間論）。開集合系から生成される <InlineMath math="\sigma" />-加法族が、測度論で最も基本的な <InlineMath math="\sigma" />-加法族になります。
            </p>

            <ContentBox type="definition" title="Definition 1.1-4 (ボレル集合族)">
                <p>位相空間 <InlineMath math="X" /> の開集合全体から生成される <InlineMath math="\sigma" />-加法族を <InlineMath math="\mathcal{B}(X)" /> と書き、<b>ボレル集合族（ボレル <InlineMath math="\sigma" />-加法族、Borel <InlineMath math="\sigma" />-algebra）</b>という。その元を<b>ボレル集合（Borel set）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.1-6 (<InlineMath math="\mathbb{R}" /> のボレル集合)</span>}>
                <p>(1) 開集合はボレル集合であり、閉集合は開集合の補集合なのでボレル集合である。特に1点集合 <InlineMath math="\{a\}" /> はボレル集合である。</p>
                <p>(2) <InlineMath math="\mathbb{Q}" /> は1点集合の可算和なのでボレル集合であり、無理数全体 <InlineMath math="\mathbb{R} \setminus \mathbb{Q}" /> もボレル集合である。</p>
                <p>(3) 可算個の開集合の共通部分を <b><InlineMath math="G_\delta" /> 集合</b>、可算個の閉集合の和集合を <b><InlineMath math="F_\sigma" /> 集合</b>という。これらは Proposition 1.1-1 よりボレル集合である。たとえば半開区間 <InlineMath math="[0, 1)" /> は</p>
                <BlockMath math="[0, 1) = \bigcap_{n=1}^\infty \Bigl(-\frac{1}{n}, 1\Bigr) = \bigcup_{n=2}^\infty \Bigl[0, 1 - \frac{1}{n}\Bigr]" />
                <p>と書けるので、<InlineMath math="G_\delta" /> 集合でもあり <InlineMath math="F_\sigma" /> 集合でもある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{R}" /> の開集合は複雑な形をしうるので、生成系としてはもっと扱いやすい集合族を使いたくなります。実は、区間や半直線だけで同じボレル集合族が生成されます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.1-3 (<InlineMath math="\mathcal{B}(\mathbb{R})" /> の生成系)</span>}>
                <p>次の3つの集合族は、いずれも <InlineMath math="\mathcal{B}(\mathbb{R})" /> を生成する。</p>
                <p>(1) 開区間 <InlineMath math="(a, b)" />（<InlineMath math="a < b" />）全体 <InlineMath math="\mathcal{E}_1" /></p>
                <p>(2) 半開区間 <InlineMath math="(a, b]" />（<InlineMath math="a < b" />）全体 <InlineMath math="\mathcal{E}_2" /></p>
                <p>(3) 半直線 <InlineMath math="(a, \infty)" />（<InlineMath math="a \in \mathbb{R}" />）全体 <InlineMath math="\mathcal{E}_3" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma(\mathcal{E}_1) = \mathcal{B}(\mathbb{R})" /> を示す。開区間は開集合なので <InlineMath math="\sigma(\mathcal{E}_1) \subset \mathcal{B}(\mathbb{R})" /> である。逆に開集合 <InlineMath math="U" /> と <InlineMath math="x \in U" /> をとると、<InlineMath math="(x - \varepsilon, x + \varepsilon) \subset U" /> となる <InlineMath math="\varepsilon > 0" /> があり、有理数の稠密性から <InlineMath math="x - \varepsilon < p < x < q < x + \varepsilon" /> となる有理数 <InlineMath math="p, q" /> がとれる。よって</p>
                <BlockMath math="U = \bigcup \{(p, q) \mid p, q \in \mathbb{Q},\ (p, q) \subset U\}" />
                <p>であり、右辺は可算個の開区間の和なので <InlineMath math="U \in \sigma(\mathcal{E}_1)" /> である。<InlineMath math="\sigma(\mathcal{E}_1)" /> は開集合をすべて含む <InlineMath math="\sigma" />-加法族なので <InlineMath math="\mathcal{B}(\mathbb{R}) \subset \sigma(\mathcal{E}_1)" /> である。</p>
                <p>次に、生成系の書き換えを示す。次の等式が成り立つ。</p>
                <BlockMath math="\begin{aligned} (a, b] &= \bigcap_{n=1}^\infty \Bigl(a, b + \frac{1}{n}\Bigr), \\ (a, b) &= \bigcup_{n > 1/(b - a)} \Bigl(a, b - \frac{1}{n}\Bigr] \end{aligned}" />
                <p>第1式より <InlineMath math="\mathcal{E}_2 \subset \sigma(\mathcal{E}_1)" />、したがって <InlineMath math="\sigma(\mathcal{E}_2) \subset \sigma(\mathcal{E}_1)" /> である。第2式より逆の包含も成り立ち、<InlineMath math="\sigma(\mathcal{E}_2) = \sigma(\mathcal{E}_1)" /> である。さらに</p>
                <BlockMath math="\begin{aligned} (a, \infty) &= \bigcup_{n=1}^\infty (a, a + n], \\ (a, b] &= (a, \infty) \setminus (b, \infty) \end{aligned}" />
                <p>より <InlineMath math="\sigma(\mathcal{E}_3) = \sigma(\mathcal{E}_2)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題により、ボレル集合に関する性質は、半開区間や半直線について確かめれば十分な場合が多くなります。§1.4 でルベーグ測度を作るときも、半直線の可測性を示すだけでボレル集合全体の可測性が得られます。生成系から具体的な集合を作る練習をしておきます。
            </p>

            <ContentBox type="example" title="Example 1.1-7 (生成系の書き換え)">
                <p>半開区間 <InlineMath math="(a, b]" /> 全体から閉区間と1点集合を作る。</p>
                <BlockMath math="\begin{aligned} [a, b] &= \bigcap_{n=1}^\infty \Bigl(a - \frac{1}{n}, b\Bigr], \\ \{a\} &= \bigcap_{n=1}^\infty \Bigl(a - \frac{1}{n}, a\Bigr] \end{aligned}" />
                <p>第1式で、<InlineMath math="x \in [a, b]" /> ならばすべての <InlineMath math="n" /> で <InlineMath math="a - 1/n < x \le b" /> である。逆に <InlineMath math="x < a" /> ならば <InlineMath math="1/n < a - x" /> となる <InlineMath math="n" /> で <InlineMath math="x \notin (a - 1/n, b]" /> となる。第2式も同様である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理</h2>

            <p className="leading-relaxed">
                「ある性質をもつ集合全体が <InlineMath math="\sigma" />-加法族になる」ことを示したい場面がよくあります。ところが、測度の値が等しいといった性質は、差集合や増大列の和では保たれても、共通部分では保たれないことがあります。そこで、条件を弱めた集合族を導入し、その間の関係を調べます。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.1-5 (<InlineMath math="\pi" /> 系と <InlineMath math="\lambda" /> 系)</span>}>
                <p>(1) 集合族 <InlineMath math="\mathcal{P} \subset 2^X" /> が、<InlineMath math="A, B \in \mathcal{P}" /> ならば</p>
                <BlockMath math="A \cap B \in \mathcal{P}" />
                <p>を満たすとき、<InlineMath math="\mathcal{P}" /> を<b><InlineMath math="\pi" /> 系（<InlineMath math="\pi" />-system）</b>という。</p>
                <p>(2) 集合族 <InlineMath math="\mathcal{D} \subset 2^X" /> が次の3条件を満たすとき、<InlineMath math="\mathcal{D}" /> を<b><InlineMath math="\lambda" /> 系（<InlineMath math="\lambda" />-system、ディンキン系、Dynkin system）</b>という。</p>
                <p>(i) <InlineMath math="X \in \mathcal{D}" /> である。</p>
                <p>(ii) <InlineMath math="A, B \in \mathcal{D}" />、<InlineMath math="A \subset B" /> ならば <InlineMath math="B \setminus A \in \mathcal{D}" /> である。</p>
                <p>(iii) <InlineMath math="A_1 \subset A_2 \subset \cdots" /> が <InlineMath math="\mathcal{D}" /> の元の増大列ならば <InlineMath math="\displaystyle \bigcup_n A_n \in \mathcal{D}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.1-8 (<InlineMath math="\pi" /> 系と <InlineMath math="\lambda" /> 系の例)</span>}>
                <p>(1) <InlineMath math="\mathbb{R}" /> の半直線 <InlineMath math="(-\infty, a]" />（<InlineMath math="a \in \mathbb{R}" />）全体に空集合を加えた族は <InlineMath math="\pi" /> 系である。実際 <InlineMath math="(-\infty, a] \cap (-\infty, b] = (-\infty, \min\{a, b\}]" /> である。</p>
                <p>(2) <InlineMath math="X = \{1, 2, 3, 4\}" /> の部分集合のうち、偶数個の元をもつもの全体を <InlineMath math="\mathcal{D}" /> とする。<InlineMath math="X" /> は4個の元をもつので <InlineMath math="X \in \mathcal{D}" /> である。<InlineMath math="A \subset B" /> がともに偶数個の元をもてば、<InlineMath math="B \setminus A" /> の元の個数 <InlineMath math="|B| - |A|" /> も偶数である。<InlineMath math="X" /> は有限なので、増大列はある番号から先は一定であり、条件 (iii) も満たされる。よって <InlineMath math="\mathcal{D}" /> は <InlineMath math="\lambda" /> 系である。しかし <InlineMath math="\{1, 2\} \cap \{2, 3\} = \{2\} \notin \mathcal{D}" /> であるから、<InlineMath math="\mathcal{D}" /> は <InlineMath math="\pi" /> 系でなく、<InlineMath math="\sigma" />-加法族でもない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.1-8 (2) のように、<InlineMath math="\lambda" /> 系は <InlineMath math="\sigma" />-加法族とは限りません。しかし、<InlineMath math="\pi" /> 系から生成される最小の <InlineMath math="\lambda" /> 系は <InlineMath math="\sigma" />-加法族になります。これが次の定理です。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 1.1-1 (ディンキンの <InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理)</span>}>
                <p><InlineMath math="\mathcal{P}" /> を <InlineMath math="X" /> 上の <InlineMath math="\pi" /> 系、<InlineMath math="\mathcal{D}" /> を <InlineMath math="\mathcal{P} \subset \mathcal{D}" /> を満たす <InlineMath math="\lambda" /> 系とする。このとき <InlineMath math="\sigma(\mathcal{P}) \subset \mathcal{D}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>準備</b>：<InlineMath math="\lambda" /> 系の任意の族の共通部分は <InlineMath math="\lambda" /> 系である（Proposition 1.1-2 と同じ議論）。そこで <InlineMath math="\mathcal{P}" /> を含むすべての <InlineMath math="\lambda" /> 系の共通部分を <InlineMath math="\lambda(\mathcal{P})" /> とおく。<InlineMath math="\lambda(\mathcal{P}) \subset \mathcal{D}" /> であるから、<InlineMath math="\lambda(\mathcal{P})" /> が <InlineMath math="\sigma" />-加法族であることを示せば、<InlineMath math="\sigma(\mathcal{P}) \subset \lambda(\mathcal{P}) \subset \mathcal{D}" /> となって証明が終わる。</p>
                <p><b>Step 1</b>：<InlineMath math="A \in \mathcal{P}" /> を固定し、<InlineMath math="\mathcal{D}_A = \{B \subset X \mid A \cap B \in \lambda(\mathcal{P})\}" /> とおく。<InlineMath math="\mathcal{D}_A" /> が <InlineMath math="\lambda" /> 系であることを確かめる。<InlineMath math="A \cap X = A \in \mathcal{P} \subset \lambda(\mathcal{P})" /> より <InlineMath math="X \in \mathcal{D}_A" /> である。<InlineMath math="B \subset C" />、<InlineMath math="B, C \in \mathcal{D}_A" /> ならば、<InlineMath math="A \cap B \subset A \cap C" /> はともに <InlineMath math="\lambda(\mathcal{P})" /> に属し、</p>
                <BlockMath math="A \cap (C \setminus B) = (A \cap C) \setminus (A \cap B)" />
                <p>は条件 (ii) より <InlineMath math="\lambda(\mathcal{P})" /> に属する。増大列 <InlineMath math="B_n \in \mathcal{D}_A" /> については、<InlineMath math="A \cap \bigcup B_n = \bigcup (A \cap B_n)" /> が増大列の和なので <InlineMath math="\lambda(\mathcal{P})" /> に属する。よって <InlineMath math="\mathcal{D}_A" /> は <InlineMath math="\lambda" /> 系である。<InlineMath math="\mathcal{P}" /> は <InlineMath math="\pi" /> 系なので <InlineMath math="\mathcal{P} \subset \mathcal{D}_A" /> であり、最小性から <InlineMath math="\lambda(\mathcal{P}) \subset \mathcal{D}_A" /> である。すなわち、<InlineMath math="A \in \mathcal{P}" />、<InlineMath math="B \in \lambda(\mathcal{P})" /> ならば <InlineMath math="A \cap B \in \lambda(\mathcal{P})" /> である。</p>
                <p><b>Step 2</b>：<InlineMath math="B \in \lambda(\mathcal{P})" /> を固定し、<InlineMath math="\mathcal{D}^B = \{C \subset X \mid B \cap C \in \lambda(\mathcal{P})\}" /> とおく。Step 1 と同じ議論で <InlineMath math="\mathcal{D}^B" /> は <InlineMath math="\lambda" /> 系であり、Step 1 の結論から <InlineMath math="\mathcal{P} \subset \mathcal{D}^B" /> である。よって <InlineMath math="\lambda(\mathcal{P}) \subset \mathcal{D}^B" /> となり、<InlineMath math="\lambda(\mathcal{P})" /> は共通部分について閉じている。</p>
                <p><b>Step 3</b>：共通部分で閉じた <InlineMath math="\lambda" /> 系 <InlineMath math="\mathcal{L}" /> は <InlineMath math="\sigma" />-加法族であることを示す。<InlineMath math="A \in \mathcal{L}" /> ならば <InlineMath math="A^c = X \setminus A \in \mathcal{L}" /> である。<InlineMath math="A, B \in \mathcal{L}" /> ならば <InlineMath math="A \cup B = (A^c \cap B^c)^c \in \mathcal{L}" /> である。<InlineMath math="A_1, A_2, \dots \in \mathcal{L}" /> について <InlineMath math="B_n = A_1 \cup \dots \cup A_n \in \mathcal{L}" /> は増大列なので、<InlineMath math="\bigcup A_n = \bigcup B_n \in \mathcal{L}" /> である。</p>
                <p>Step 2 と Step 3 より <InlineMath math="\lambda(\mathcal{P})" /> は <InlineMath math="\sigma" />-加法族である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理の使い方は決まっています。示したい性質をもつ集合全体が <InlineMath math="\lambda" /> 系であることを確かめ、その中に生成系となる <InlineMath math="\pi" /> 系が含まれることを確かめるのです。測度を学ぶ前なので、有限集合上の「重み付きの個数」で練習します。
            </p>

            <ContentBox type="example" title={<span>Example 1.1-9 (<InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理の使い方)</span>}>
                <p><InlineMath math="X = \{1, 2, 3\}" /> 上の非負の重み <InlineMath math="p_x, q_x" />（<InlineMath math="x \in X" />）について、<InlineMath math="\displaystyle P(A) = \sum_{x \in A} p_x" />、<InlineMath math="\displaystyle Q(A) = \sum_{x \in A} q_x" /> とおく。<InlineMath math="P" /> と <InlineMath math="Q" /> が <InlineMath math="\mathcal{P} = \{\{1\}, \{1, 2\}, X\}" /> 上で一致すると仮定する。<InlineMath math="\{1\} \cap \{1, 2\} = \{1\}" /> などから <InlineMath math="\mathcal{P}" /> は <InlineMath math="\pi" /> 系である。</p>
                <p><InlineMath math="\mathcal{D} = \{A \subset X \mid P(A) = Q(A)\}" /> は <InlineMath math="\lambda" /> 系である。実際 <InlineMath math="X \in \mathcal{D}" /> であり、<InlineMath math="A \subset B" />、<InlineMath math="A, B \in \mathcal{D}" /> ならば</p>
                <BlockMath math="P(B \setminus A) = P(B) - P(A) = Q(B) - Q(A) = Q(B \setminus A)" />
                <p>である。<InlineMath math="X" /> は有限なので増大列の条件は自動的に満たされる。<InlineMath math="\mathcal{P} \subset \mathcal{D}" /> であるから、Theorem 1.1-1 より <InlineMath math="\sigma(\mathcal{P}) \subset \mathcal{D}" /> である。Example 1.1-4 と同様に <InlineMath math="\sigma(\mathcal{P})" /> は分割 <InlineMath math="\{1\}, \{2\}, \{3\}" /> から作られるので <InlineMath math="\sigma(\mathcal{P}) = 2^X" /> であり、<InlineMath math="P = Q" /> がすべての部分集合で成り立つ。直接計算でも、<InlineMath math="p_1 = q_1" />、<InlineMath math="p_1 + p_2 = q_1 + q_2" />、<InlineMath math="p_1 + p_2 + p_3 = q_1 + q_2 + q_3" /> から <InlineMath math="p_x = q_x" /> が得られる。</p>
                <p>この議論は、Theorem 1.2-2（測度の一意性）でそのまま使われる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、なぜ有限和ではなく可算和で閉じることを要求するのかを振り返っておきます。
            </p>

            <ContentBox type="remark" title="なぜ可算和で閉じることが必要か">
                <p>解析学の基本的な操作は極限です。関数列 <InlineMath math="f_n" /> の極限 <InlineMath math="f" /> について <InlineMath math="\{f > a\}" /> のような集合を調べると、それは <InlineMath math="\{f_n > a\}" /> たちの可算回の和や共通部分で表されます（§2.2）。可算和で閉じていないと、極限関数のレベル集合の「大きさ」を測ることさえできません。一方、非可算個の和まで許すと、1点集合から任意の集合が作れてしまい、可測集合を選別する意味がなくなります（Example 1.1-5 を参照）。「可算」はこの2つの要請のちょうどよい折り合いであり、第3章の単調収束定理や優収束定理は、この条件の上に成り立っています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「集合族と<InlineMath math="\sigma" />-加法族」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「測度の定義と基本的性質」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限加法族は有限個の集合演算で、<InlineMath math="\sigma" />-加法族は可算個の集合演算で閉じた集合族である。</li>
                    <li><InlineMath math="\sigma" />-加法族の共通部分は <InlineMath math="\sigma" />-加法族であり、任意の集合族 <InlineMath math="\mathcal{E}" /> から最小の <InlineMath math="\sigma" />-加法族 <InlineMath math="\sigma(\mathcal{E})" /> が生成される。</li>
                    <li>ボレル集合族 <InlineMath math="\mathcal{B}(X)" /> は開集合系から生成される。<InlineMath math="\mathcal{B}(\mathbb{R})" /> は開区間、半開区間、半直線のいずれからも生成される。</li>
                    <li><InlineMath math="\pi" /> 系を含む <InlineMath math="\lambda" /> 系は、その <InlineMath math="\pi" /> 系が生成する <InlineMath math="\sigma" />-加法族を含む（<InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
