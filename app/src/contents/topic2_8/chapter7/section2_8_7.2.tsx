import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AlternatingGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §7.1 で、置換の符号が準同型 <InlineMath math="\mathrm{sgn} : S_n \to \{\pm 1\}" /> であることを示しました。本節では、その核である交代群 <InlineMath math="A_n" /> を調べます。<InlineMath math="A_4" /> はラグランジュの定理の逆が成り立たない例を与え、<InlineMath math="n \geq 5" /> の <InlineMath math="A_n" /> は非可換な単純群の最初の系列になります。この単純性から、5 次以上の対称群が可解でないことが導かれます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交代群の定義と生成元</h2>

            <p>
                偶置換全体は、符号の準同型の核として部分群になります。
            </p>

            <ContentBox type="definition" title="Definition 7.2-1 (交代群)">
                <p><InlineMath math="n \geq 2" /> について、偶置換全体</p>
                <BlockMath math="A_n = \mathrm{Ker}\, \mathrm{sgn} = \{\sigma \in S_n \mid \mathrm{sgn}(\sigma) = 1\}" />
                <p className="mt-2">を <InlineMath math="n" /> 次の<b>交代群（alternating group）</b>という。記号 <InlineMath math="A_n" /> のほか <InlineMath math="\mathfrak{A}_n" /> も使われる。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.2-1 (<InlineMath math="A_3" /> と <InlineMath math="A_4" /> の元)</span>}>
                <p>(1) <InlineMath math="S_3" /> の偶置換は単位元と 3-巡回置換なので、<InlineMath math="A_3 = \{e, (1\,2\,3), (1\,3\,2)\}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="S_4" /> の巡回型ごとに符号を調べると（Example 7.1-6）、偶置換は単位元、巡回型 <InlineMath math="(2, 2)" /> の 3 個、3-巡回置換 8 個である。よって <InlineMath math="A_4" /> は次の 12 個の元からなる。</p>
                <BlockMath math="\begin{aligned} &e, \quad (1\,2)(3\,4), \quad (1\,3)(2\,4), \\ &(1\,4)(2\,3), \end{aligned}" />
                <BlockMath math="\begin{aligned} &(1\,2\,3), \ (1\,3\,2), \ (1\,2\,4), \ (1\,4\,2), \\ &(1\,3\,4), \ (1\,4\,3), \ (2\,3\,4), \ (2\,4\,3) \end{aligned}" />

            </ContentBox>

            <p>
                例で見た位数は、一般に <InlineMath math="|S_n|" /> のちょうど半分です。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (交代群の基本性質)">
                <p><InlineMath math="n \geq 2" /> のとき、<InlineMath math="A_n \trianglelefteq S_n" />、<InlineMath math="|A_n| = n!/2" /> であり、</p>
                <BlockMath math="S_n/A_n \cong \{\pm 1\}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{sgn}" /> は準同型（Theorem 7.1-2）なので、核 <InlineMath math="A_n" /> は正規部分群である（Theorem 5.2-1）。<InlineMath math="\mathrm{sgn}((1\,2)) = -1" /> より <InlineMath math="\mathrm{sgn}" /> は全射であり、第一同型定理（Theorem 6.1-1）より <InlineMath math="S_n/A_n \cong \{\pm 1\}" /> である。ラグランジュの定理より <InlineMath math="|A_n| = |S_n|/2 = n!/2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="S_n" /> が互換で生成されるのに対し、<InlineMath math="A_n" /> は 3-巡回置換で生成されます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (3-巡回置換による生成)">
                <p><InlineMath math="n \geq 3" /> のとき、<InlineMath math="A_n" /> は 3-巡回置換全体で生成される。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>3-巡回置換は偶置換なので（Corollary 7.1-1）、それらで生成される部分群は <InlineMath math="A_n" /> に含まれる。逆に <InlineMath math="\sigma \in A_n" /> を互換の積で表すと（Proposition 7.1-3）、個数は偶数である（Corollary 7.1-1）。互換を二つずつ組にすると、各組は次のいずれかである。</p>
                <p className="mt-2">(i) 同じ互換の組なら積は <InlineMath math="e" /> である。</p>
                <p className="mt-2">(ii) 文字を一つ共有する組は、共有する文字を <InlineMath math="a" /> として <InlineMath math="(a\ b)(a\ c)" /> と書けて、<InlineMath math="(a\ c)" /> を先に施すと <InlineMath math="a \mapsto c" />、<InlineMath math="c \mapsto b" />、<InlineMath math="b \mapsto a" /> なので</p>
                <BlockMath math="(a\ b)(a\ c) = (a\ c\ b)" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(iii) 共有する文字がない組 <InlineMath math="(a\ b)(c\ d)" /> については、<InlineMath math="(b\ c\ d)" /> を先に施すと <InlineMath math="a \mapsto b" />、<InlineMath math="b \mapsto a" />、<InlineMath math="c \mapsto d" />、<InlineMath math="d \mapsto c" /> なので</p>
                <BlockMath math="(a\ b)(c\ d) = (a\ b\ c)(b\ c\ d)" />
                <p className="mt-2">である。</p>
                <p className="mt-2">よって <InlineMath math="\sigma" /> は 3-巡回置換の積である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明中の等式を、具体的な文字で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-2 (3-巡回置換の積への分解)">
                <p><InlineMath math="(1\,2)(3\,4) = (1\,2\,3)(2\,3\,4)" /> を確かめる。<InlineMath math="(2\,3\,4)" /> を先に施すと</p>
                <BlockMath math="1 \mapsto 1 \mapsto 2, \quad 2 \mapsto 3 \mapsto 1, \quad 3 \mapsto 4 \mapsto 4, \quad 4 \mapsto 2 \mapsto 3" />
                <p className="mt-2">となり、たしかに <InlineMath math="(1\,2)(3\,4)" /> に等しい。同様に <InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" /> である（Example 1.2-8）。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="A_4" /> の構造</h2>

            <p>
                <InlineMath math="A_4" /> は位数 <InlineMath math="12" /> の群で、興味深い構造をもっています。まず、自明でない正規部分群を見つけます。
            </p>

            <ContentBox type="example" title={<span>Example 7.2-3 (<InlineMath math="A_4" /> の正規部分群 <InlineMath math="V" />)</span>}>
                <BlockMath math="V = \{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}" />
                <p className="mt-2">とする。単位元以外の元の位数は <InlineMath math="2" /> であり、たとえば <InlineMath math="(1\,2)(3\,4) \cdot (1\,3)(2\,4) = (1\,4)(2\,3)" /> のように、単位元でない相異なる二つの元の積は残りの一つになる。よって <InlineMath math="V" /> は部分群である。<InlineMath math="V" /> は <InlineMath math="\{e\}" /> と巡回型 <InlineMath math="(2, 2)" /> の共役類の和集合なので、Theorem 7.1-3 より任意の <InlineMath math="g \in S_4" /> について <InlineMath math="gVg^{-1} = V" /> であり、<InlineMath math="V \trianglelefteq S_4" /> である。<InlineMath math="V \subset A_4" /> なので <InlineMath math="V \trianglelefteq A_4" /> でもある。<InlineMath math="V" /> は <InlineMath math="\{e\}" /> とも <InlineMath math="A_4" /> とも異なるので、<InlineMath math="A_4" /> は単純群でない。</p>

            </ContentBox>

            <p>
                一方で、<InlineMath math="A_4" /> には存在しそうで存在しない部分群があります。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 7.2-3 (<InlineMath math="A_4" /> は位数 6 の部分群をもたない)</span>}>
                <p><InlineMath math="A_4" /> には位数 <InlineMath math="6" /> の部分群は存在しない。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>位数 <InlineMath math="6" /> の部分群 <InlineMath math="H" /> があったとすると、<InlineMath math="[A_4 : H] = 2" /> である。まず、任意の <InlineMath math="g \in A_4" /> について <InlineMath math="g^2 \in H" /> であることを示す。<InlineMath math="g \in H" /> なら <InlineMath math="g^2 \in H" /> である。<InlineMath math="g \notin H" /> のとき、左剰余類は <InlineMath math="H" /> と <InlineMath math="gH" /> の二つだけである。もし <InlineMath math="g^2 \notin H" /> なら <InlineMath math="g^2H = gH" /> となり、両辺に左から <InlineMath math="g^{-1}" /> を掛けて <InlineMath math="gH = H" />、すなわち <InlineMath math="g \in H" /> となって矛盾する。</p>
                <p className="mt-2">3-巡回置換 <InlineMath math="t" /> は <InlineMath math="t^3 = e" /> をみたすので <InlineMath math="t = t^4 = (t^2)^2" /> であり、<InlineMath math="t^2 \in H" /> に上の結果を適用すると <InlineMath math="t \in H" /> である。よって <InlineMath math="H" /> は 3-巡回置換 8 個と単位元を含み、<InlineMath math="|H| \geq 9" /> となって矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題は、ラグランジュの定理について重要なことを教えてくれます。
            </p>

            <ContentBox type="remark" title="ラグランジュの定理の逆の反例">
                <p>ラグランジュの定理より、部分群の位数は群の位数の約数です。しかしその逆、「<InlineMath math="|G|" /> の約数 <InlineMath math="d" /> ごとに位数 <InlineMath math="d" /> の部分群がある」は一般には成り立たず、<InlineMath math="A_4" /> は <InlineMath math="12" /> の約数 <InlineMath math="6" /> に対して位数 <InlineMath math="6" /> の部分群をもたない最小の例です。巡回群やアーベル群では逆が成り立ち、また <InlineMath math="d" /> が素数冪のときには一般の有限群でも成り立ちます（シローの定理、発展的な群論）。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="A_n" /> の単純性</h2>

            <p>
                <InlineMath math="n \geq 5" /> のとき、<InlineMath math="A_n" /> は単純群になります。証明は二つの補題に分けて行います。まず、3-巡回置換どうしが <InlineMath math="A_n" /> の中で共役であることを示します。
            </p>

            <ContentBox type="lemma" title="Lemma 7.2-1 (3-巡回置換の共役)">
                <p><InlineMath math="n \geq 5" /> のとき、任意の二つの 3-巡回置換は <InlineMath math="A_n" /> の中で共役である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の 3-巡回置換 <InlineMath math="(a\ b\ c)" /> が <InlineMath math="A_n" /> の中で <InlineMath math="(1\,2\,3)" /> と共役であることを示せばよい。<InlineMath math="\pi(1) = a" />、<InlineMath math="\pi(2) = b" />、<InlineMath math="\pi(3) = c" /> となる <InlineMath math="\pi \in S_n" /> をとると、Proposition 7.1-4 より <InlineMath math="\pi(1\,2\,3)\pi^{-1} = (a\ b\ c)" /> である。<InlineMath math="\pi" /> が偶置換なら示された。<InlineMath math="\pi" /> が奇置換なら、<InlineMath math="n \geq 5" /> なので <InlineMath math="\pi' = \pi(4\,5)" /> を考えると、<InlineMath math="\pi'" /> は偶置換である。<InlineMath math="(4\,5)" /> と <InlineMath math="(1\,2\,3)" /> は互いに素なので可換であり（Proposition 7.1-1）、</p>
                <BlockMath math="\begin{aligned} \pi'(1\,2\,3)\pi'^{-1} &= \pi(4\,5)(1\,2\,3)(4\,5)^{-1}\pi^{-1} \\ &= \pi(1\,2\,3)\pi^{-1} = (a\ b\ c) \end{aligned}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                次の補題が証明の中心です。正規部分群は共役で閉じているので、交換子を作る操作で閉じています。これを利用して、正規部分群の中に 3-巡回置換を見つけます。
            </p>

            <ContentBox type="lemma" title="Lemma 7.2-2 (正規部分群は 3-巡回置換を含む)">
                <p><InlineMath math="n \geq 5" /> とし、<InlineMath math="N" /> を <InlineMath math="A_n" /> の正規部分群で <InlineMath math="N \neq \{e\}" /> とする。このとき <InlineMath math="N" /> は 3-巡回置換を含む。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma \in N" />、<InlineMath math="\sigma \neq e" /> をとる。<InlineMath math="\rho \in A_n" /> について、<InlineMath math="N" /> の正規性より <InlineMath math="\rho\sigma\rho^{-1} \in N" /> なので <InlineMath math="\rho\sigma\rho^{-1}\sigma^{-1} \in N" /> である。<InlineMath math="\rho = (a\ b\ c)" /> のとき、Proposition 7.1-4 より <InlineMath math="\sigma\rho^{-1}\sigma^{-1} = \sigma(a\ c\ b)\sigma^{-1} = (\sigma(c)\ \sigma(b)\ \sigma(a))" /> なので</p>
                <BlockMath math="\rho\sigma\rho^{-1}\sigma^{-1} = (a\ b\ c)\,(\sigma(c)\ \sigma(b)\ \sigma(a))" />
                <p className="mt-2">である。<InlineMath math="\sigma" /> の巡回置換分解で場合分けする。</p>
                <p className="mt-2">場合 1：長さ <InlineMath math="4" /> 以上の巡回置換を含むとき。<InlineMath math="\sigma = (a_1\ a_2\ a_3\ a_4\ \cdots)\mu" />（<InlineMath math="\mu" /> は残りの因子）と書き、<InlineMath math="\rho = (a_1\ a_2\ a_3)" /> とすると、上の式は <InlineMath math="(a_1\ a_2\ a_3)(a_4\ a_3\ a_2)" /> となる。右の因子を先に施すと <InlineMath math="a_1 \mapsto a_2" />、<InlineMath math="a_2 \mapsto a_4" />、<InlineMath math="a_4 \mapsto a_1" />、<InlineMath math="a_3 \mapsto a_3" /> なので、これは 3-巡回置換 <InlineMath math="(a_1\ a_2\ a_4)" /> であり、<InlineMath math="N" /> に属する。</p>
                <p className="mt-2">場合 2：3-巡回置換を二つ以上含むとき。<InlineMath math="\sigma = (a_1\ a_2\ a_3)(a_4\ a_5\ a_6)\mu" /> と書き、<InlineMath math="\rho = (a_1\ a_2\ a_4)" /> とすると、上の式は <InlineMath math="(a_1\ a_2\ a_4)(a_5\ a_3\ a_2)" /> となり、同様に計算すると 5-巡回置換 <InlineMath math="(a_1\ a_2\ a_5\ a_3\ a_4)" /> である。これは <InlineMath math="N" /> の元なので、場合 1 を適用して <InlineMath math="N" /> は 3-巡回置換を含む。</p>
                <p className="mt-2">場合 3：3-巡回置換をちょうど一つ含み、他の因子が互換であるとき。<InlineMath math="\sigma = (a_1\ a_2\ a_3)\mu" />（<InlineMath math="\mu" /> は互いに素な互換の積）と書くと、因子が可換なので <InlineMath math="\sigma^2 = (a_1\ a_2\ a_3)^2\mu^2 = (a_1\ a_3\ a_2)" /> であり、これは <InlineMath math="N" /> に属する。</p>
                <p className="mt-2">場合 4：互いに素な互換の積であるとき。<InlineMath math="\sigma" /> は偶置換なので互換は 2 個以上あり、<InlineMath math="\sigma = (a_1\ a_2)(a_3\ a_4)\mu" /> と書ける。<InlineMath math="\rho = (a_1\ a_2\ a_3)" /> とすると、上の式は <InlineMath math="(a_1\ a_2\ a_3)(a_4\ a_1\ a_2)" /> となり、計算すると <InlineMath math="\pi = (a_1\ a_3)(a_2\ a_4)" /> である。<InlineMath math="n \geq 5" /> なので <InlineMath math="a_1, \ldots, a_4" /> と異なる文字 <InlineMath math="a_5" /> がある。<InlineMath math="\pi \in N" /> に <InlineMath math="\xi = (a_1\ a_3\ a_5)" /> で同じ操作を行うと、<InlineMath math="\pi(a_1) = a_3" />、<InlineMath math="\pi(a_3) = a_1" />、<InlineMath math="\pi(a_5) = a_5" /> より</p>
                <BlockMath math="\begin{aligned} \xi\pi\xi^{-1}\pi^{-1} &= (a_1\ a_3\ a_5)(a_5\ a_1\ a_3) \\ &= (a_1\ a_3\ a_5)^2 = (a_1\ a_5\ a_3) \end{aligned}" />
                <p className="mt-2">であり、これは <InlineMath math="N" /> に属する。</p>
                <p className="mt-2">巡回置換の長さがすべて <InlineMath math="3" /> 以下の場合は 3-巡回置換の個数で場合 2、3、4 に分かれるので、すべての場合が尽くされた。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                二つの補題を合わせると、主定理が得られます。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 7.2-1 (<InlineMath math="A_n" /> の単純性)</span>}>
                <p><InlineMath math="n \geq 5" /> のとき、<InlineMath math="A_n" /> は単純群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_n \neq \{e\}" /> である。<InlineMath math="N \trianglelefteq A_n" />、<InlineMath math="N \neq \{e\}" /> とする。Lemma 7.2-2 より <InlineMath math="N" /> は 3-巡回置換 <InlineMath math="t" /> を含む。Lemma 7.2-1 より、任意の 3-巡回置換は <InlineMath math="gtg^{-1}" />（<InlineMath math="g \in A_n" />）と書け、<InlineMath math="N" /> の正規性からこれは <InlineMath math="N" /> に属する。よって <InlineMath math="N" /> はすべての 3-巡回置換を含み、Proposition 7.2-2 より <InlineMath math="N = A_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明の手順を、<InlineMath math="A_5" /> の具体的な元でたどってみます。
            </p>

            <ContentBox type="example" title={<span>Example 7.2-4 (<InlineMath math="A_5" /> での計算)</span>}>
                <p><InlineMath math="N \trianglelefteq A_5" /> が <InlineMath math="\sigma = (1\,2)(3\,4)" /> を含むとする。これは Lemma 7.2-2 の場合 4 で <InlineMath math="a_1 = 1" />、<InlineMath math="a_2 = 2" />、<InlineMath math="a_3 = 3" />、<InlineMath math="a_4 = 4" /> としたものである。<InlineMath math="\rho = (1\,2\,3)" /> とすると</p>
                <BlockMath math="\rho\sigma\rho^{-1}\sigma^{-1} = (1\,2\,3)(4\,1\,2) = (1\,3)(2\,4)" />
                <p className="mt-2">が <InlineMath math="N" /> に属する。<InlineMath math="a_5 = 5" />、<InlineMath math="\xi = (1\,3\,5)" /> とすると</p>
                <BlockMath math="\begin{aligned} \xi\,(1\,3)(2\,4)\,\xi^{-1}\,\bigl((1\,3)(2\,4)\bigr)^{-1} &= (1\,3\,5)(5\,1\,3) \\ &= (1\,5\,3) \end{aligned}" />
                <p className="mt-2">が <InlineMath math="N" /> に属する。Lemma 7.2-1 と Proposition 7.2-2 より <InlineMath math="N = A_5" /> である。</p>

            </ContentBox>

            <p>
                単純性から、可解性について重要な結論が得られます。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 7.2-1 (<InlineMath math="A_n" /> と <InlineMath math="S_n" /> は可解でない)</span>}>
                <p><InlineMath math="n \geq 5" /> のとき、<InlineMath math="A_n" /> と <InlineMath math="S_n" /> は可解群でない。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_n" /> は非可換である。実際、<InlineMath math="(3\,4\,5)" /> を先に施して計算すると <InlineMath math="(1\,2\,3)(3\,4\,5) = (1\,2\,3\,4\,5)" />、<InlineMath math="(3\,4\,5)(1\,2\,3) = (1\,2\,4\,5\,3)" /> であり、両者は異なる。Theorem 7.2-1 より <InlineMath math="A_n" /> は非可換な単純群なので、Proposition 4.4-4 より可解でない。<InlineMath math="S_n" /> が可解なら、その部分群 <InlineMath math="A_n" /> も可解になるので（Proposition 4.4-3）、<InlineMath math="S_n" /> も可解でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一方、<InlineMath math="n \leq 4" /> の対称群は可解です。
            </p>

            <ContentBox type="example" title={<span>Example 7.2-5 (<InlineMath math="S_4" /> は可解)</span>}>
                <p>部分群の列 <InlineMath math="S_4 \supset A_4 \supset V \supset \{e\}" /> を考える（<InlineMath math="V" /> は Example 7.2-3 の群）。<InlineMath math="A_4 \trianglelefteq S_4" />、<InlineMath math="V \trianglelefteq A_4" />、<InlineMath math="\{e\} \trianglelefteq V" /> であり、商群は</p>
                <BlockMath math="S_4/A_4 \cong \{\pm 1\}, \qquad A_4/V \cong \mathbb{Z}/3\mathbb{Z}, \qquad V/\{e\} \cong V" />
                <p className="mt-2">とどれもアーベル群である（<InlineMath math="A_4/V" /> は位数 <InlineMath math="3" /> なので Corollary 5.3-1 による）。Theorem 4.4-1 より <InlineMath math="S_4" /> は可解群である。部分群 <InlineMath math="S_3" />、<InlineMath math="S_2" /> も可解である（Proposition 4.4-3）。</p>

            </ContentBox>

            <p>
                最小の非可換単純群 <InlineMath math="A_5" /> は、幾何学的な対象としても現れます。
            </p>

            <ContentBox type="remark" title="正二十面体の回転群">
                <p>正二十面体を自分自身に重ねる回転全体は位数 <InlineMath math="60" /> の群をなし、<InlineMath math="A_5" /> と同型であることが知られています。回転軸のうち、互いに直交する 3 本ずつの組が 5 組あり、各回転はこの 5 組を偶置換として入れ替えます。位数 <InlineMath math="60" /> の <InlineMath math="A_5" /> は最小の非可換単純群であり、5 次方程式が一般には根号で解けないというアーベル＝ルフィニの定理も、Corollary 7.2-1 の <InlineMath math="S_5" /> の非可解性に基づいています（体論）。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「交代群<InlineMath math="A_n" />」の内容を、次にまとめます。続く §7.3 では「二面体群<InlineMath math="D_n" />」に進みます。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>交代群 <InlineMath math="A_n = \mathrm{Ker}\, \mathrm{sgn}" /> は偶置換全体で、<InlineMath math="A_n \trianglelefteq S_n" />、<InlineMath math="|A_n| = n!/2" /> である。<InlineMath math="n \geq 3" /> では 3-巡回置換で生成される。</li>
                    <li><InlineMath math="V = \{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}" /> は <InlineMath math="S_4" /> と <InlineMath math="A_4" /> の正規部分群であり、<InlineMath math="A_4" /> は単純でない。</li>
                    <li><InlineMath math="A_4" /> は位数 <InlineMath math="6" /> の部分群をもたず、ラグランジュの定理の逆の反例になる。</li>
                    <li><InlineMath math="n \geq 5" /> のとき <InlineMath math="A_n" /> は単純群であり、<InlineMath math="A_n" /> と <InlineMath math="S_n" /> は可解でない。<InlineMath math="S_4" /> は可解である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
