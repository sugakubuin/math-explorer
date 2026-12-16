import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ParacompactnessAndPartitionOfUnity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                コンパクト性は「有限個で覆える」という強い条件でした。しかし、<InlineMath math="\mathbb{R}^n" /> のようにコンパクトでない空間でも、開被覆を「どの点の近くでも有限個しか重ならない」被覆に取り替えられることがあります。
                この性質を<b>パラコンパクト性</b>といいます。
                パラコンパクト・ハウスドルフ空間では<b>1の分割</b>が存在し、局所的に定義された関数をつなぎ合わせて大域的な関数を作ることができます。
                この道具は、多様体論でリーマン計量の構成や微分形式の積分に使われます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所有限な被覆とパラコンパクト性</h2>

            <p>
                開被覆から有限部分被覆が選べないときでも、各点の近くで「有限個しか効いてこない」ように被覆を作り直せれば、有限和の議論を局所的に使えます。
                そのために、被覆の細分と局所有限性を定義します。
            </p>

            <ContentBox type="definition" title="Definition 7.9-1 (細分・局所有限)">
                <p>位相空間 <InlineMath math="X" /> について、次のように定める。</p>
                <p className="mt-2">(1) <InlineMath math="X" /> の被覆 <InlineMath math="\mathcal{U}" />、<InlineMath math="\mathcal{V}" /> について、<InlineMath math="\mathcal{V}" /> の各元が <InlineMath math="\mathcal{U}" /> のある元に含まれるとき、<InlineMath math="\mathcal{V}" /> を <InlineMath math="\mathcal{U}" /> の<b>細分（refinement）</b>という。<InlineMath math="\mathcal{V}" /> の元がすべて開集合のとき、<b>開細分</b>という。</p>
                <p className="mt-2">(2) <InlineMath math="X" /> の部分集合の族 <InlineMath math="\{A_\lambda\}_{\lambda \in \Lambda}" /> が<b>局所有限（locally finite）</b>であるとは、各点 <InlineMath math="x \in X" /> が、有限個の <InlineMath math="\lambda" /> を除いて <InlineMath math="A_\lambda" /> と交わらない近傍をもつことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.9-1 (局所有限な被覆と、そうでない被覆)">
                <p>(1) <InlineMath math="\mathbb{R}" /> の開被覆 <InlineMath math="\{ (n - 1, n + 1) \}_{n \in \mathbb{Z}}" /> は局所有限である。点 <InlineMath math="x" /> の近傍 <InlineMath math="(x - 1, x + 1)" /> と交わる <InlineMath math="(n - 1, n + 1)" /> は、<InlineMath math="|n - x| < 2" /> をみたす高々4個の <InlineMath math="n" /> に限られる。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{R}" /> の開被覆 <InlineMath math="\{ (-n, n) \}_{n \geq 1}" /> は局所有限でない。点 <InlineMath math="0" /> の任意の近傍は、すべての <InlineMath math="(-n, n)" /> と交わる。一方、(1) の被覆は (2) の被覆の開細分である。実際、<InlineMath math="(n - 1, n + 1) \subset (-(|n| + 1), |n| + 1)" /> である。</p>
            </ContentBox>

            <p>
                Example 7.9-1 のように、局所有限でない開被覆でも、局所有限な開細分に取り替えられることがあります。これがどんな開被覆でもできる空間を考えます。
            </p>

            <ContentBox type="definition" title="Definition 7.9-2 (パラコンパクト空間)">
                <p>ハウスドルフ空間 <InlineMath math="X" /> が<b>パラコンパクト（paracompact）</b>であるとは、<InlineMath math="X" /> の任意の開被覆が局所有限な開細分をもつことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.9-2 (パラコンパクト空間の基本例)">
                <p>(1) コンパクト・ハウスドルフ空間はパラコンパクトである。開被覆から選んだ有限部分被覆は、元が有限個であるから局所有限な開細分である。</p>
                <p className="mt-2">(2) 離散空間はパラコンパクトである。任意の開被覆に対し、1点集合の族 <InlineMath math="\{ \{x\} \}_{x \in X}" /> は開細分であり、各点 <InlineMath math="x" /> の近傍 <InlineMath math="\{x\}" /> はその中の1個としか交わらないので、局所有限である。</p>
            </ContentBox>

            <p>
                局所有限な族は、閉包をとる操作と和集合をとる操作が交換できる、という便利な性質をもちます。この性質が、以下の証明で何度も使われます。
            </p>

            <ContentBox type="lemma" title="Lemma 7.9-1 (局所有限な族の閉包)">
                <p>位相空間 <InlineMath math="X" /> の部分集合の族 <InlineMath math="\{A_\lambda\}_{\lambda \in \Lambda}" /> が局所有限ならば、閉包の族 <InlineMath math="\{\overline{A_\lambda}\}_{\lambda \in \Lambda}" /> も局所有限であり、次が成り立つ。</p>
                <BlockMath math="\overline{\bigcup_{\lambda \in \Lambda} A_\lambda} = \bigcup_{\lambda \in \Lambda} \overline{A_\lambda}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="x" /> をとり、<InlineMath math="A_{\lambda_1}, \dots, A_{\lambda_k}" /> 以外の <InlineMath math="A_\lambda" /> と交わらない開近傍 <InlineMath math="U" /> をとる（近傍は開近傍に取り替えてよい）。<InlineMath math="U" /> は開集合であるから、<InlineMath math="U \cap A_\lambda = \emptyset" /> ならば <InlineMath math="A_\lambda \subset X \setminus U" /> であり、<InlineMath math="X \setminus U" /> は閉集合なので <InlineMath math="\overline{A_\lambda} \subset X \setminus U" /> である。よって <InlineMath math="U" /> は <InlineMath math="\overline{A_{\lambda_1}}, \dots, \overline{A_{\lambda_k}}" /> 以外の <InlineMath math="\overline{A_\lambda}" /> と交わらず、閉包の族は局所有限である。</p>
                <p className="mt-2">等式について、各 <InlineMath math="\overline{A_\lambda}" /> は <InlineMath math="\overline{\bigcup A_\lambda}" /> に含まれるので、右辺は左辺に含まれる。逆に、<InlineMath math="x" /> が右辺に属さないとする。上の <InlineMath math="U" /> について</p>
                <BlockMath math="V = U \setminus (\overline{A_{\lambda_1}} \cup \dots \cup \overline{A_{\lambda_k}})" />
                <p className="mt-2">とおくと、<InlineMath math="V" /> は <InlineMath math="x" /> を含む開集合であり、どの <InlineMath math="A_\lambda" /> とも交わらない。よって <InlineMath math="V \cap \bigcup A_\lambda = \emptyset" /> であり、<InlineMath math="x" /> は左辺に属さない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                局所有限性の仮定を外すと、この等式は成り立ちません。
            </p>

            <ContentBox type="example" title="Example 7.9-3 (局所有限でない族)">
                <p><InlineMath math="\mathbb{R}" /> の1点集合の族 <InlineMath math="A_n = \{1/n\}" />（<InlineMath math="n \geq 1" />）を考える。各 <InlineMath math="\overline{A_n} = A_n" /> であるから、右辺は <InlineMath math="\{1/n \mid n \geq 1\}" /> である。一方、<InlineMath math="1/n \to 0" /> であるから <InlineMath math="0" /> は左辺に属する。点 <InlineMath math="0" /> の任意の近傍は無限個の <InlineMath math="A_n" /> と交わるので、この族は局所有限でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラコンパクト空間の例と正規性</h2>

            <p>
                コンパクトでない空間がパラコンパクトであることを示す、典型的な方法を述べます。
                局所コンパクト空間（§7.8）を、コンパクト集合の増大列で「内側から」埋め尽くし、その隙間の「輪」ごとに有限個の開集合を選ぶ、という考え方です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.9-1 (局所コンパクト空間のパラコンパクト性)">
                <p>局所コンパクトで第2可算公理を満たすハウスドルフ空間は、パラコンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(i) コンパクト集合の増大列の構成：<InlineMath math="X" /> の可算開基を <InlineMath math="\mathcal{B}" /> とし、閉包がコンパクトである <InlineMath math="B \in \mathcal{B}" /> 全体を <InlineMath math="B_1, B_2, \dots" /> と並べる（有限個のときは、重複を許して無限列に並べる）。これらは <InlineMath math="X" /> を覆う。実際、<InlineMath math="x \in X" /> について、局所コンパクト性から <InlineMath math="x \in U \subset K" /> をみたす開集合 <InlineMath math="U" /> とコンパクト集合 <InlineMath math="K" /> があり、<InlineMath math="x \in B \subset U" /> をみたす <InlineMath math="B \in \mathcal{B}" /> がある。<InlineMath math="K" /> は閉集合であるから（Theorem 7.2-2）<InlineMath math="\overline{B} \subset K" /> であり、<InlineMath math="\overline{B}" /> はコンパクト集合 <InlineMath math="K" /> の閉部分集合としてコンパクトである（Proposition 7.2-1）。</p>
                <p className="mt-2"><InlineMath math="K_1 = \overline{B_1}" /> とおく。<InlineMath math="K_n" /> がコンパクトのとき、<InlineMath math="K_n" /> は有限個の <InlineMath math="B_j" /> で覆われるので、<InlineMath math="K_n \subset B_1 \cup \dots \cup B_m" /> かつ <InlineMath math="m \geq n + 1" /> となる <InlineMath math="m" /> をとり、</p>
                <BlockMath math="K_{n+1} = \overline{B_1} \cup \dots \cup \overline{B_m}" />
                <p className="mt-2">とおく。有限個のコンパクト集合の和集合はコンパクトであるから <InlineMath math="K_{n+1}" /> はコンパクトであり、<InlineMath math="K_n \subset B_1 \cup \dots \cup B_m \subset \mathrm{int}\, K_{n+1}" /> である。また <InlineMath math="B_n \subset K_n" /> であるから <InlineMath math="\displaystyle \bigcup_n K_n = X" /> である。</p>
                <p className="mt-2">(ii) 局所有限な開細分の構成：<InlineMath math="\mathcal{U}" /> を開被覆とする。<InlineMath math="K_0 = K_{-1} = \emptyset" /> とおき、<InlineMath math="n \geq 1" /> について</p>
                <BlockMath math="\begin{aligned} A_n &= K_n \setminus \mathrm{int}\, K_{n-1}, \\ O_n &= \mathrm{int}\, K_{n+1} \setminus K_{n-2} \end{aligned}" />
                <p className="mt-2">とおく。<InlineMath math="A_n" /> はコンパクト集合 <InlineMath math="K_n" /> の閉部分集合であるからコンパクトであり、<InlineMath math="K_{n-2}" /> は閉集合であるから <InlineMath math="O_n" /> は開集合である。<InlineMath math="K_{n-2} \subset \mathrm{int}\, K_{n-1}" /> より <InlineMath math="A_n \subset O_n" /> である。各 <InlineMath math="x \in A_n" /> について <InlineMath math="x \in U_x" /> となる <InlineMath math="U_x \in \mathcal{U}" /> をとると、<InlineMath math="\{U_x \cap O_n\}_{x \in A_n}" /> は <InlineMath math="A_n" /> を覆うので、有限部分族 <InlineMath math="\mathcal{V}_n" /> で <InlineMath math="A_n" /> を覆える。</p>
                <p className="mt-2"><InlineMath math="\displaystyle \mathcal{V} = \bigcup_n \mathcal{V}_n" /> は <InlineMath math="\mathcal{U}" /> の開細分である。<InlineMath math="x \in X" /> について、<InlineMath math="x \in K_n" /> となる最小の <InlineMath math="n" /> をとると <InlineMath math="x \in A_n" /> であるから、<InlineMath math="\mathcal{V}" /> は <InlineMath math="X" /> を覆う。局所有限性を示す。<InlineMath math="x \in K_{m-1} \subset \mathrm{int}\, K_m" /> となる <InlineMath math="m" /> をとる。<InlineMath math="n \geq m + 2" /> ならば <InlineMath math="O_n \cap K_m = \emptyset" /> であるから、近傍 <InlineMath math="\mathrm{int}\, K_m" /> と交わりうるのは <InlineMath math="\mathcal{V}_1, \dots, \mathcal{V}_{m+1}" /> の元だけであり、それらは有限個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理から、ユークリッド空間がパラコンパクトであることが確かめられます。
            </p>

            <ContentBox type="example" title="Example 7.9-4 (ユークリッド空間とその開集合)">
                <p><InlineMath math="\mathbb{R}^n" /> は局所コンパクト（Example 7.8-1）で、第2可算公理を満たし（Example 1.3-5）、ハウスドルフである。Theorem 7.9-1 より <InlineMath math="\mathbb{R}^n" /> はパラコンパクトである。</p>
                <p className="mt-2"><InlineMath math="\mathbb{R}^n" /> の開集合 <InlineMath math="W" /> もパラコンパクトである。<InlineMath math="x \in W" /> について <InlineMath math="\overline{B(x, 2\varepsilon)} \subset W" /> となる <InlineMath math="\varepsilon > 0" /> をとると、<InlineMath math="x \in B(x, \varepsilon) \subset \overline{B(x, \varepsilon)}" /> であり、閉球 <InlineMath math="\overline{B(x, \varepsilon)}" /> はコンパクトであるから（Theorem 7.5-1）、<InlineMath math="W" /> は局所コンパクトである。第2可算公理とハウスドルフ性は部分空間に遺伝する（Proposition 5.1-5）。</p>
            </ContentBox>

            <p>
                次に、パラコンパクト性が強い分離性をもたらすことを示します。§7.2 でコンパクト・ハウスドルフ空間が正規であることを見ましたが（Corollary 7.2-1）、同じ結論がパラコンパクト空間でも成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.9-2 (パラコンパクト空間の正規性)">
                <p>パラコンパクト空間は正則であり、さらに正規である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次の主張を示す。「<InlineMath math="E, F" /> を交わらない閉集合とし、各 <InlineMath math="y \in F" /> について、<InlineMath math="y \in U_y" /> かつ <InlineMath math="\overline{U_y} \cap E = \emptyset" /> をみたす開集合 <InlineMath math="U_y" /> があるとする。このとき、<InlineMath math="E" /> と <InlineMath math="F" /> は交わらない開集合で分離できる。」</p>
                <p className="mt-2">主張の証明：<InlineMath math="\{U_y\}_{y \in F} \cup \{X \setminus F\}" /> は開被覆であるから、局所有限な開細分 <InlineMath math="\mathcal{V}" /> がある。<InlineMath math="F" /> と交わる <InlineMath math="V \in \mathcal{V}" /> 全体を <InlineMath math="\mathcal{V}_F" /> とする。<InlineMath math="V \in \mathcal{V}_F" /> は <InlineMath math="X \setminus F" /> に含まれないので、ある <InlineMath math="U_y" /> に含まれ、<InlineMath math="\overline{V} \cap E = \emptyset" /> である。<InlineMath math="W = \bigcup \mathcal{V}_F" /> は <InlineMath math="F" /> を含む開集合である。<InlineMath math="\mathcal{V}_F" /> は局所有限であるから、Lemma 7.9-1 より</p>
                <BlockMath math="\overline{W} = \bigcup_{V \in \mathcal{V}_F} \overline{V}" />
                <p className="mt-2">であり、<InlineMath math="\overline{W} \cap E = \emptyset" /> である。よって <InlineMath math="X \setminus \overline{W}" /> と <InlineMath math="W" /> は、それぞれ <InlineMath math="E" />、<InlineMath math="F" /> を含む交わらない開集合である。</p>
                <p className="mt-2">正則性：点 <InlineMath math="x" /> と <InlineMath math="x \notin F" /> をみたす閉集合 <InlineMath math="F" /> をとり、<InlineMath math="E = \{x\}" /> とする（ハウスドルフ空間では1点集合は閉集合である）。各 <InlineMath math="y \in F" /> について、ハウスドルフ性より <InlineMath math="x \in O" />、<InlineMath math="y \in U_y" />、<InlineMath math="O \cap U_y = \emptyset" /> をみたす開集合がある。<InlineMath math="\overline{U_y} \subset X \setminus O" /> であるから <InlineMath math="x \notin \overline{U_y}" /> であり、主張より <InlineMath math="x" /> と <InlineMath math="F" /> は分離できる。</p>
                <p className="mt-2">正規性：交わらない閉集合 <InlineMath math="E, F" /> をとる。各 <InlineMath math="y \in F" /> について、正則性より <InlineMath math="E \subset O" />、<InlineMath math="y \in U_y" />、<InlineMath math="O \cap U_y = \emptyset" /> をみたす開集合がある。<InlineMath math="\overline{U_y} \subset X \setminus O" /> であるから <InlineMath math="\overline{U_y} \cap E = \emptyset" /> であり、主張より <InlineMath math="E" /> と <InlineMath math="F" /> は分離できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Theorem 7.9-1 と Theorem 7.9-2 を組み合わせると、具体的な空間の正規性が分かります。
            </p>

            <ContentBox type="example" title="Example 7.9-5 (ユークリッド空間の開集合の正規性)">
                <p>Example 7.9-4 より、<InlineMath math="\mathbb{R}^n" /> の開集合 <InlineMath math="W" /> はパラコンパクトである。Theorem 7.9-2 より <InlineMath math="W" /> は正規であり、ウリゾーンの補題（Lemma 6.4-1）より、<InlineMath math="W" /> の交わらない閉集合は連続関数で分離できる。たとえば <InlineMath math="W = \mathbb{R}^2 \setminus \{0\}" /> において、閉集合 <InlineMath math="\{ |x| \le 1/2 \} \cap W" /> と <InlineMath math="\{ |x| \ge 2 \}" /> は交わらないので、連続関数で分離できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1の分割</h2>

            <p>
                局所有限な開被覆の各開集合の上に関数を作り、それらを足し合わせて全体の関数を作るために、「足すと 1 になる関数の族」を用意します。
            </p>

            <ContentBox type="definition" title="Definition 7.9-3 (台・1の分割)">
                <p>(1) 関数 <InlineMath math="f: X \to \mathbb{R}" /> の<b>台（support）</b>を、<InlineMath math="\mathrm{supp}\, f = \overline{\{ x \in X \mid f(x) \neq 0 \}}" /> と定める。</p>
                <p className="mt-2">(2) 連続関数の族 <InlineMath math="\{\varphi_\lambda: X \to [0, 1]\}_{\lambda \in \Lambda}" /> が<b>1の分割（partition of unity）</b>であるとは、台の族 <InlineMath math="\{\mathrm{supp}\, \varphi_\lambda\}" /> が局所有限であり、各点 <InlineMath math="x" /> で次が成り立つことをいう（局所有限性より、左辺は有限和である）。</p>
                <BlockMath math="\sum_{\lambda \in \Lambda} \varphi_\lambda(x) = 1" />
                <p className="mt-2">(3) 開被覆 <InlineMath math="\mathcal{U}" /> について、各 <InlineMath math="\mathrm{supp}\, \varphi_\lambda" /> が <InlineMath math="\mathcal{U}" /> のある元に含まれるとき、1の分割は <InlineMath math="\mathcal{U}" /> に<b>従属する（subordinate to）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.9-6 (実数直線上の山形関数)">
                <p><InlineMath math="n \in \mathbb{Z}" /> について <InlineMath math="\varphi_n(x) = \max\{0,\ 1 - |x - n|\}" /> とおく。<InlineMath math="\mathrm{supp}\, \varphi_n = [n - 1, n + 1]" /> であり、Example 7.9-1 と同様にこの族は局所有限である。<InlineMath math="x \in [n, n + 1]" /> のとき、0 でない可能性があるのは <InlineMath math="\varphi_n" /> と <InlineMath math="\varphi_{n+1}" /> だけであり、</p>
                <BlockMath math="\varphi_n(x) + \varphi_{n+1}(x) = (1 - (x - n)) + (x - n) = 1" />
                <p className="mt-2">である。よって <InlineMath math="\{\varphi_n\}" /> は1の分割であり、<InlineMath math="[n - 1, n + 1] \subset (n - 2, n + 2)" /> より開被覆 <InlineMath math="\{(n - 2, n + 2)\}_{n \in \mathbb{Z}}" /> に従属する。</p>
            </ContentBox>

            <p>
                1の分割を構成するには、ウリゾーンの補題（Lemma 6.4-1）で「1 になる集合」と「0 になる集合」を指定する必要があります。そのために、開被覆の各元を少しずつ縮めても被覆のままにできることを示します。
            </p>

            <ContentBox type="lemma" title="Lemma 7.9-2 (縮小補題)">
                <p>正規空間 <InlineMath math="X" /> の局所有限な開被覆 <InlineMath math="\{U_\lambda\}_{\lambda \in \Lambda}" /> に対し、<InlineMath math="\overline{V_\lambda} \subset U_\lambda" />（<InlineMath math="\lambda \in \Lambda" />）をみたす開被覆 <InlineMath math="\{V_\lambda\}_{\lambda \in \Lambda}" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Gamma \subset \Lambda" /> と開集合の族 <InlineMath math="\{V_\lambda\}_{\lambda \in \Gamma}" /> の組で、<InlineMath math="\overline{V_\lambda} \subset U_\lambda" />（<InlineMath math="\lambda \in \Gamma" />）をみたし、<InlineMath math="\{V_\lambda\}_{\lambda \in \Gamma} \cup \{U_\lambda\}_{\lambda \in \Lambda \setminus \Gamma}" /> が <InlineMath math="X" /> を覆うものを「部分縮小」とよぶ。<InlineMath math="\Gamma \subset \Gamma'" /> かつ <InlineMath math="\Gamma" /> 上で <InlineMath math="V" /> が一致するとき、<InlineMath math="(\Gamma, V) \le (\Gamma', V')" /> と順序を入れる。<InlineMath math="\Gamma = \emptyset" /> は部分縮小であるから、全体は空でない。</p>
                <p className="mt-2">鎖 <InlineMath math="\{(\Gamma_i, V^i)\}" /> について、<InlineMath math="\displaystyle \Gamma^* = \bigcup_i \Gamma_i" /> とし、<InlineMath math="\lambda \in \Gamma_i" /> のとき <InlineMath math="V_\lambda = V^i_\lambda" /> と定める（鎖であるから矛盾なく定まる）。これが被覆であることを示す。<InlineMath math="x \in X" /> をとる。局所有限性より、<InlineMath math="x" /> を含む <InlineMath math="U_\lambda" /> は有限個 <InlineMath math="U_{\lambda_1}, \dots, U_{\lambda_k}" /> である。ある <InlineMath math="\lambda_j \notin \Gamma^*" /> ならば、<InlineMath math="x \in U_{\lambda_j}" /> は族に含まれる。すべての <InlineMath math="\lambda_j \in \Gamma^*" /> ならば、鎖の性質から <InlineMath math="\lambda_1, \dots, \lambda_k \in \Gamma_i" /> となる <InlineMath math="i" /> がある。<InlineMath math="(\Gamma_i, V^i)" /> は部分縮小であり、<InlineMath math="\lambda \notin \Gamma_i" /> ならば <InlineMath math="x \notin U_\lambda" /> であるから、<InlineMath math="x \in V^i_\lambda = V_\lambda" /> となる <InlineMath math="\lambda \in \Gamma_i" /> がある。よって <InlineMath math="(\Gamma^*, V)" /> は鎖の上界であり、ツォルンの補題より極大な部分縮小 <InlineMath math="(\Gamma, V)" /> が存在する。</p>
                <p className="mt-2"><InlineMath math="\Gamma = \Lambda" /> を示す。<InlineMath math="\mu \notin \Gamma" /> があるとし、</p>
                <BlockMath math="C = X \setminus \Bigl( \bigcup_{\lambda \in \Gamma} V_\lambda \cup \bigcup_{\lambda \notin \Gamma,\, \lambda \neq \mu} U_\lambda \Bigr)" />
                <p className="mt-2">とおく。<InlineMath math="C" /> は閉集合であり、被覆の条件より <InlineMath math="C \subset U_\mu" /> である。交わらない閉集合 <InlineMath math="C" /> と <InlineMath math="X \setminus U_\mu" /> に正規性を用いると、<InlineMath math="C \subset V_\mu" />、<InlineMath math="X \setminus U_\mu \subset O" />、<InlineMath math="V_\mu \cap O = \emptyset" /> をみたす開集合がとれ、<InlineMath math="\overline{V_\mu} \subset X \setminus O \subset U_\mu" /> である。<InlineMath math="(\Gamma \cup \{\mu\}, V)" /> は部分縮小となり、極大性に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                縮小補題とウリゾーンの補題を組み合わせると、1の分割の存在が示せます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.9-3 (1の分割の存在)">
                <p>パラコンパクト空間 <InlineMath math="X" /> の任意の開被覆 <InlineMath math="\mathcal{U}" /> に対し、<InlineMath math="\mathcal{U}" /> に従属する1の分割が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{U}" /> の局所有限な開細分 <InlineMath math="\{U_\lambda\}_{\lambda \in \Lambda}" /> をとる。Theorem 7.9-2 より <InlineMath math="X" /> は正規である。Lemma 7.9-2 を2回用いて、<InlineMath math="\overline{V_\lambda} \subset U_\lambda" /> をみたす開被覆 <InlineMath math="\{V_\lambda\}" /> と、<InlineMath math="\overline{W_\lambda} \subset V_\lambda" /> をみたす開被覆 <InlineMath math="\{W_\lambda\}" /> をとる（<InlineMath math="V_\lambda \subset U_\lambda" /> より <InlineMath math="\{V_\lambda\}" /> も局所有限である）。</p>
                <p className="mt-2">交わらない閉集合 <InlineMath math="\overline{W_\lambda}" /> と <InlineMath math="X \setminus V_\lambda" /> にウリゾーンの補題（Lemma 6.4-1）を用いて、<InlineMath math="\overline{W_\lambda}" /> 上で 1、<InlineMath math="X \setminus V_\lambda" /> 上で 0 となる連続関数 <InlineMath math="f_\lambda: X \to [0, 1]" /> をとる。<InlineMath math="\{f_\lambda \neq 0\} \subset V_\lambda" /> であるから <InlineMath math="\mathrm{supp}\, f_\lambda \subset \overline{V_\lambda} \subset U_\lambda" /> であり、<InlineMath math="\{U_\lambda\}" /> の局所有限性から台の族も局所有限である。</p>
                <p className="mt-2"><InlineMath math="\displaystyle f = \sum_\lambda f_\lambda" /> とおく。各点 <InlineMath math="x" /> は、有限個の台としか交わらない開近傍 <InlineMath math="N" /> をもち、<InlineMath math="N" /> 上で <InlineMath math="f" /> は有限個の連続関数の和に等しいので連続である。各点の開近傍上で連続な関数は連続であるから、<InlineMath math="f" /> は連続である。また <InlineMath math="\{W_\lambda\}" /> は被覆であるから、<InlineMath math="x \in W_\lambda" /> となる <InlineMath math="\lambda" /> について <InlineMath math="f(x) \ge f_\lambda(x) = 1" /> である。</p>
                <p className="mt-2"><InlineMath math="\varphi_\lambda = f_\lambda / f" /> とおくと、<InlineMath math="\varphi_\lambda" /> は連続で値は <InlineMath math="[0, 1]" /> に入り、<InlineMath math="\mathrm{supp}\, \varphi_\lambda = \mathrm{supp}\, f_\lambda" /> は <InlineMath math="\mathcal{U}" /> のある元に含まれ、<InlineMath math="\displaystyle \sum_\lambda \varphi_\lambda = f / f = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定理の構成を、実数直線の2つの開集合からなる被覆で具体的に確かめます。
            </p>

            <ContentBox type="example" title="Example 7.9-7 (2つの開集合に従属する1の分割)">
                <p><InlineMath math="\mathbb{R}" /> の開被覆 <InlineMath math="\{ (-\infty, 1),\ (0, \infty) \}" /> を考える。</p>
                <BlockMath math="\varphi_1(x) = \begin{cases} 1 & (x \le 1/3) \\ 2 - 3x & (1/3 < x < 2/3) \\ 0 & (x \ge 2/3) \end{cases}" />
                <p className="mt-2">とし、<InlineMath math="\varphi_2 = 1 - \varphi_1" /> とおく。<InlineMath math="\varphi_1, \varphi_2" /> は連続で値は <InlineMath math="[0, 1]" /> に入り、和は 1 である。台は</p>
                <BlockMath math="\begin{aligned} \mathrm{supp}\, \varphi_1 &= (-\infty, 2/3] \subset (-\infty, 1), \\ \mathrm{supp}\, \varphi_2 &= [1/3, \infty) \subset (0, \infty) \end{aligned}" />
                <p className="mt-2">であるから、<InlineMath math="\{\varphi_1, \varphi_2\}" /> はこの被覆に従属する1の分割である。</p>
            </ContentBox>

            <p>
                ここで学んだ道具が、後の分野でどのように使われるかを見ておきます。
            </p>

            <ContentBox type="remark" title="多様体論・距離空間との関係">
                <p>
                    多様体論で扱う多様体は、局所的にユークリッド空間と同相で、第2可算公理を満たすハウスドルフ空間です。局所コンパクトでもあるので、Theorem 7.9-1 よりパラコンパクトであり、1の分割が存在します。多様体論では、なめらかな関数による1の分割を用いて、リーマン計量の存在や微分形式の積分の定義を、局所的な構成の貼り合わせとして与えます。
                </p>
                <p className="mt-2">
                    また、すべての距離空間はパラコンパクトであることが知られています（A. H. ストーン、1948年）。第2可算公理を仮定しない場合の証明はより難しく、本サイトでは扱いません。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「パラコンパクト性と1の分割」について見てきました。最後に、要点をまとめておきます。次の第8章では「連結性」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.9 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>各点の近傍が有限個の元としか交わらない族を局所有限という。局所有限な族では、閉包と和集合が交換できる。</li>
                    <li>任意の開被覆が局所有限な開細分をもつハウスドルフ空間をパラコンパクトという。コンパクト・ハウスドルフ空間はパラコンパクトである。</li>
                    <li>局所コンパクトで第2可算公理を満たすハウスドルフ空間（<InlineMath math="\mathbb{R}^n" /> やその開集合）はパラコンパクトである。</li>
                    <li>パラコンパクト空間は正規であり、任意の開被覆に従属する1の分割をもつ。証明には縮小補題とウリゾーンの補題を用いる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
