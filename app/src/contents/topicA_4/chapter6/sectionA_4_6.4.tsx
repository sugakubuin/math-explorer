import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CryptographyAndLearningTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">計算量理論は、「難しい問題が存在するか」を問う理論です。ところが、問題が難しいことは、いつも困ったことではありません。暗号は、解くのが難しい問題が存在することを、積極的に利用します。暗号を破ることが難しいから、安全なのです。一方、データから規則を見つけ出す機械学習は、反対に、ある種の問題が、易しいことを利用します。</p>

            <p className="leading-relaxed">この節では、暗号の最も基本的な部品である一方向性関数を定め、その存在が <InlineMath math="P \ne \mathrm{NP}" /> を導くことを示します。次に、学習の数理モデルである PAC 学習を定め、必要な例の個数を評価します。最後に、計算の難しさが、暗号と学習の両方にどう関わるかを、補足としてまとめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一方向性関数</h2>

            <p className="leading-relaxed">一方向性関数は、計算するのは易しいが、逆を求めるのは難しい関数です。「難しい」を、「ごく稀にしか成功しない」と読むために、確率が十分に小さい、という概念が必要です。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (無視できる関数、一方向性関数)">
                <p>関数 <InlineMath math="\mu : \mathbb{N} \to \mathbb{R}_{\ge 0}" /> が<b>無視できる</b>（negligible）とは、すべての定数 <InlineMath math="c" /> について、十分大きな <InlineMath math="n" /> で <InlineMath math="\mu(n) < n^{-c}" /> となることをいう。</p>
                <p>多項式時間で計算できる関数 <InlineMath math="f : \{0, 1\}^* \to \{0, 1\}^*" />（長さを保つ）が<b>一方向性関数</b>であるとは、乱数を使う、すべての多項式時間のアルゴリズム <InlineMath math="A" /> について、次の確率が <InlineMath math="n" /> の無視できる関数であることをいう。</p>
                <BlockMath math="\Pr_{x \in \{0,1\}^n}\bigl[f(A(1^n, f(x))) = f(x)\bigr]" />
                <p>ただし、確率は、<InlineMath math="x" /> の選び方と、<InlineMath math="A" /> の乱数についてとる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (整数の積が一方向性関数の候補であること、恒等関数がそうでないこと)">
                <p>整数の積 <InlineMath math="f(a, b) = a \cdot b" />（<InlineMath math="a, b" /> は <InlineMath math="n" /> ビットの整数）の逆を求めることは、素因数分解である。たとえば <InlineMath math="f(11, 13) = 143" /> の逆は、2 から順に割って、<InlineMath math="143 = 11 \times 13" /> を見つければよい（割り切れる最小の数は 11 で、<InlineMath math="n = 4" /> では、11 までの 10 回程度で足りる）。ところが、<InlineMath math="n" /> ビットの数に対して、この方法は <InlineMath math="2^{n}" /> に近い回数の割り算が必要で、<InlineMath math="n" /> について指数時間である。多項式時間の素因数分解のアルゴリズムは、知られていないので、積は、一方向性関数の<b>候補</b>である（存在は、証明されていない）。</p>
                <p className="mt-2">なお、<InlineMath math="a, b" /> が一様な整数なら、積は確率 <InlineMath math="3/4" /> で偶数で、因数 2 がすぐ見つかる。このため、無視できない確率で逆を求められてしまい、<InlineMath math="f(a, b) = ab" /> そのものは、定義を充たさない。実際の候補は、<InlineMath math="a, b" /> を、素数に限った積である。一方、恒等関数 <InlineMath math="f(x) = x" /> は、<InlineMath math="A(1^n, y) = y" /> が、確率 1 で逆を求めるので、一方向性関数ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">一方向性関数が存在するかどうかは、現在も未解決です。ただし、存在すれば、計算量理論の最大の問題の答えが決まります。逆を求めることが、NP の問題になるからです。</p>

            <ContentBox type="proposition" title={<span>Proposition 6.4-1 (一方向性関数と <InlineMath math="P \ne \mathrm{NP}" />)</span>}>
                <p>一方向性関数が存在すれば、<InlineMath math="P \ne \mathrm{NP}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対偶を示す。<InlineMath math="P = \mathrm{NP}" /> として、<InlineMath math="f" /> を、多項式時間で計算できる、長さを保つ関数とする。言語 <InlineMath math="L_f = \{(y, u) \mid \exists x:\ f(x) = y \text{ かつ } u \text{ は } x \text{ の接頭辞}\}" /> を考える。証明書 <InlineMath math="x" /> の長さは <InlineMath math="|y|" /> で、<InlineMath math="f(x) = y" /> と、<InlineMath math="u" /> が接頭辞であることは、多項式時間で確かめられるので、<InlineMath math="L_f \in \mathrm{NP} = P" /> である。</p>
                <p className="mt-2">逆を求めるアルゴリズム <InlineMath math="A" /> を、次で定める。入力 <InlineMath math="y = f(x)" /> について、<InlineMath math="u" /> を空列から始めて、<InlineMath math="n" /> 回、<InlineMath math="(y, u0) \in L_f" /> なら <InlineMath math="u" /> に 0 を、そうでなければ 1 を、付け加える。<InlineMath math="(y, u) \in L_f" /> という性質は、各ステップで保たれる（<InlineMath math="u0" /> も <InlineMath math="u1" /> も属さないことはない）ので、最後の <InlineMath math="u" /> は <InlineMath math="f(u) = y" /> をみたす。<InlineMath math="A" /> は、<InlineMath math="L_f \in P" /> により、決定的な多項式時間で、確率 1 で逆を求めるので、<InlineMath math="f" /> は一方向性ではない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆向きに、より強い仮定である擬似乱数生成器から、一方向性関数が得られます。ここでの擬似乱数生成器は、Definition 5.4-1 を、暗号の用途に合わせたものです。種の長さ <InlineMath math="\ell" /> を、出力の長さ <InlineMath math="2\ell" /> に伸ばす、多項式時間で計算できる関数 <InlineMath math="G" /> で、すべての多項式サイズの回路 <InlineMath math="C" /> について、<InlineMath math="G" /> が <InlineMath math="C" /> を <InlineMath math="\varepsilon(\ell)" /> でごまかす（<InlineMath math="\varepsilon" /> が無視できる関数）ものとします。</p>

            <ContentBox type="proposition" title="Proposition 6.4-2 (擬似乱数生成器と一方向性関数)">
                <p>上の意味の擬似乱数生成器 <InlineMath math="G : \{0, 1\}^\ell \to \{0, 1\}^{2\ell}" /> が存在すれば、一方向性関数が存在する。実際、<InlineMath math="G" /> 自身が一方向性である（長さを保つ関数への変換は省略する）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> が一方向性でないとする。すると、多項式時間のアルゴリズム <InlineMath math="A" /> と、定数 <InlineMath math="c" /> があって、無限に多くの <InlineMath math="\ell" /> で、<InlineMath math="s" /> を一様に選んだとき、<InlineMath math="A(G(s))" /> が逆像（<InlineMath math="G(s') = G(s)" /> となる <InlineMath math="s'" />）を、確率 <InlineMath math="\ell^{-c}" /> 以上で出力する。次の判定機 <InlineMath math="D" /> を作る。入力 <InlineMath math="y \in \{0,1\}^{2\ell}" /> に対して、<InlineMath math="s' = A(y)" /> を計算し、<InlineMath math="G(s') = y" /> のとき 1 を、そうでなければ 0 を出力する。<InlineMath math="D" /> は、多項式サイズの回路で表せる。</p>
                <p className="mt-2"><InlineMath math="y = G(s)" /> のとき、<InlineMath math="D" /> は、確率 <InlineMath math="\ell^{-c}" /> 以上で 1 を出力する。一様な <InlineMath math="y" /> のとき、<InlineMath math="D" /> が 1 を出力するには、<InlineMath math="y" /> が <InlineMath math="G" /> の像に入っていなければならない。像の個数は高々 <InlineMath math="2^\ell" /> で、<InlineMath math="y" /> の個数 <InlineMath math="2^{2\ell}" /> の <InlineMath math="2^{-\ell}" /> 倍なので、その確率は <InlineMath math="2^{-\ell}" /> 以下である。したがって、<InlineMath math="D" /> の判定の差は、次の値以上である。</p>
                <BlockMath math="\ell^{-c} - 2^{-\ell}" />
                <p className="mt-2">これは、無視できる関数ではない（十分大きな <InlineMath math="\ell" /> で、<InlineMath math="\ell^{-c} - 2^{-\ell} > \ell^{-c-1}" />）ので、<InlineMath math="G" /> が <InlineMath math="D" /> をごまかすことに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明で使った、「像が全体のごく一部にすぎない」という数え上げを、小さな数で確かめます。</p>

            <ContentBox type="example" title="Example 6.4-2 (種の長さ ℓ に対し、像の個数と全体の個数の比を計算する)">
                <p>種の長さ <InlineMath math="\ell = 3" /> のとき、<InlineMath math="G" /> の出力は 6 ビットで、可能な出力は <InlineMath math="2^6 = 64" /> 個、種は <InlineMath math="2^3 = 8" /> 個なので、像は高々 8 個である。一様な 6 ビットの列が、像に入る確率は、高々 <InlineMath math="8/64 = 1/8" /> である。<InlineMath math="\ell = 10" /> では、像は高々 <InlineMath math="2^{10} = 1024" /> 個、全体は <InlineMath math="2^{20} = 1048576" /> 個で、比は <InlineMath math="2^{-10} \approx 0.001" /> である。<InlineMath math="\ell" /> が大きくなると、一様な列は、ほとんど像に入らない。</p>
                <p className="mt-2">逆像を見つけられる <InlineMath math="A" /> があって、<InlineMath math="\ell = 10" /> で成功確率が <InlineMath math="1/10" /> だとすると、判定機 <InlineMath math="D" /> は、<InlineMath math="G(s)" /> を 0.1 の確率で、一様な列を 0.001 以下の確率で、「像にある」と判定する。この差 0.099 以上が、<InlineMath math="G" /> と一様な列を見分ける力になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">PAC 学習</h2>

            <p className="leading-relaxed">暗号が、計算の難しさを使うのに対して、学習の理論は、計算が易しいことの証明を、主に扱います。学習の数理モデルとして最もよく使われるのが、ヴァリアント（Valiant）の PAC 学習（Probably Approximately Correct、おそらく、ほぼ正しい）です。未知の規則を、いくつかの例から推測して、新しいデータに対して、ほぼ正しく答える仮説を求める、という問題です。</p>

            <ContentBox type="definition" title={<span>Definition 6.4-2 (PAC 学習：仮説、誤差 <InlineMath math="\varepsilon" />、信頼度 <InlineMath math="\delta" />)</span>}>
                <p>集合 <InlineMath math="X" />（入力の全体）と、関数 <InlineMath math="c : X \to \{0, 1\}" /> の集まり <InlineMath math="\mathcal{C}" />（<b>概念の族</b>）を考える。未知の<b>目標概念</b> <InlineMath math="c \in \mathcal{C}" /> と、<InlineMath math="X" /> 上の未知の確率分布 <InlineMath math="\mathcal{D}" /> があり、学習者は、<InlineMath math="\mathcal{D}" /> から独立に選ばれた <InlineMath math="m" /> 個の<b>例</b> <InlineMath math="(x_i, c(x_i))" /> を受け取って、<b>仮説</b> <InlineMath math="h : X \to \{0, 1\}" /> を出力する。仮説の誤差を、次で定める。</p>
                <BlockMath math="\mathrm{err}(h) = \Pr_{x \sim \mathcal{D}}\bigl[h(x) \ne c(x)\bigr]" />
                <p>学習者が <b><InlineMath math="(\varepsilon, \delta)" />-PAC 学習</b>をするとは、任意の <InlineMath math="c \in \mathcal{C}" /> と <InlineMath math="\mathcal{D}" /> について、確率 <InlineMath math="1 - \delta" /> 以上で（<InlineMath math="\delta" /> を<b>信頼度</b>の誤り）、<InlineMath math="\mathrm{err}(h) \le \varepsilon" />（<InlineMath math="\varepsilon" /> を<b>誤差</b>）となることをいう。例の個数と計算時間が、<InlineMath math="1/\varepsilon, 1/\delta" /> と入力の大きさの多項式で抑えられるとき、<InlineMath math="\mathcal{C}" /> は <b>PAC 学習可能</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.4-3 (区間 <InlineMath math="[0, a]" /> の判定を学習する例)</span>}>
                <p><InlineMath math="X = [0, 1]" />、<InlineMath math="\mathcal{D}" /> は一様分布、<InlineMath math="\mathcal{C} = \{c_a \mid 0 \le a \le 1\}" />（<InlineMath math="c_a(x) = 1 \Leftrightarrow x \le a" />）とする。学習者は、「1 と判定された例の最大値 <InlineMath math="t" /> を使って、<InlineMath math="h = c_t" />」と出力する。たとえば、目標が <InlineMath math="a = 0.6" /> で、例が <InlineMath math="(0.1, 1)" />、<InlineMath math="(0.35, 1)" />、<InlineMath math="(0.5, 1)" />、<InlineMath math="(0.8, 0)" />、<InlineMath math="(0.9, 0)" /> なら、<InlineMath math="t = 0.5" /> で、仮説は <InlineMath math="[0, 0.5]" /> の判定である。誤りが起きるのは、<InlineMath math="x \in (0.5, 0.6]" /> のときだけで、誤差は <InlineMath math="0.6 - 0.5 = 0.1" /> である。</p>
                <p className="mt-2">誤差が <InlineMath math="\varepsilon" /> を超えるのは、区間 <InlineMath math="(a - \varepsilon, a]"/>（確率 <InlineMath math="\varepsilon" />）に、例が 1 つも入らないときで、その確率は <InlineMath math="(1 - \varepsilon)^m \le e^{-\varepsilon m}" /> である。これが <InlineMath math="\delta" /> 以下になるには、<InlineMath math="m \ge (1/\varepsilon) \ln(1/\delta)" /> で足りる。<InlineMath math="\varepsilon = 0.1" />、<InlineMath math="\delta = 0.05" /> なら、<InlineMath math="10 \ln 20 \approx 29.96" /> なので、30 個の例で十分である。</p>
            </ContentBox>

            <p className="leading-relaxed">概念の族が有限なら、「例にすべて合う仮説を、どれでもよいので 1 つ出力する」だけで、学習ができます。必要な例の個数は、族の大きさの対数で決まります。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (有限な仮説の集合の PAC 学習)">
                <p>仮説の有限集合 <InlineMath math="H" /> が、目標概念を含むとする（<InlineMath math="c \in H" />）。学習者が、与えられた <InlineMath math="m" /> 個の例にすべて合う（一貫した）仮説 <InlineMath math="h \in H" /> を出力するとき、例の個数が次の条件をみたせば、<InlineMath math="(\varepsilon, \delta)" />-PAC 学習ができる。</p>
                <BlockMath math="m \ge \frac{1}{\varepsilon}\Bigl(\ln |H| + \ln \frac{1}{\delta}\Bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>誤差が <InlineMath math="\varepsilon" /> を超える仮説 <InlineMath math="h \in H" />（悪い仮説）を、1 つ固定する。1 つの例が、<InlineMath math="h" /> に合う確率は、<InlineMath math="1 - \mathrm{err}(h) < 1 - \varepsilon" /> で、<InlineMath math="m" /> 個の例は独立なので、<InlineMath math="h" /> がすべての例に合う確率は、次を超えない。</p>
                <BlockMath math="(1 - \varepsilon)^m \le e^{-\varepsilon m}" />
                <p className="mt-2">悪い仮説は高々 <InlineMath math="|H|" /> 個なので、合併上界により、悪い仮説のどれかが、すべての例に合う確率は、<InlineMath math="|H|\, e^{-\varepsilon m}" /> 以下である。<InlineMath math="m \ge (1/\varepsilon)(\ln|H| + \ln(1/\delta))" /> なら、<InlineMath math="\varepsilon m \ge \ln |H| + \ln(1/\delta)" /> で、この確率は <InlineMath math="\delta" /> 以下である。したがって、確率 <InlineMath math="1 - \delta" /> 以上で、例に合う仮説はすべて、誤差が <InlineMath math="\varepsilon" /> 以下であり、学習者の出力もそうである（目標概念 <InlineMath math="c \in H" /> は、すべての例に合うので、一貫した仮説は存在する）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、具体的な概念の族に使います。<InlineMath math="n" /> 個の 0/1 変数の、変数の論理積（否定のないもの）を、単調な論理積といいます。たとえば <InlineMath math="x_1 \wedge x_3" /> です。</p>

            <ContentBox type="proposition" title="Proposition 6.4-3 (単調な論理積の PAC 学習)">
                <p>単調な論理積 <InlineMath math="\displaystyle c(x) = \bigwedge_{i \in S} x_i" />（<InlineMath math="S \subseteq \{1, \ldots, n\}" />）の族は、PAC 学習可能である。すなわち、次のアルゴリズムは、例の個数 <InlineMath math="m \ge (1/\varepsilon)(n \ln 2 + \ln(1/\delta))" /> で、<InlineMath math="(\varepsilon, \delta)" />-PAC 学習をする。1 と判定された例すべてで 1 である変数の集合を <InlineMath math="S_h" /> として、<InlineMath math="\displaystyle h(x) = \bigwedge_{i \in S_h} x_i" /> を出力する（1 と判定された例がなければ、<InlineMath math="S_h" /> は全変数の集合とする）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> の変数は、1 と判定された例（<InlineMath math="c(x) = 1" /> の例）のすべてで 1 なので、<InlineMath math="S \subseteq S_h" /> である。したがって、<InlineMath math="h(x) = 1" /> なら、<InlineMath math="S_h" /> の変数がすべて 1 なので、<InlineMath math="S" /> の変数もすべて 1 で、<InlineMath math="c(x) = 1" /> である。つまり、<InlineMath math="h" /> は、<InlineMath math="c" /> が 0 の点では、必ず 0 を出す。また、1 と判定された例では、<InlineMath math="S_h" /> の定義から、<InlineMath math="h = 1" /> である。ゆえに、<InlineMath math="h" /> は、すべての例に合う。</p>
                <p className="mt-2">単調な論理積の族の大きさは <InlineMath math="2^n" />（<InlineMath math="S" /> の選び方）なので、Theorem 6.4-1 の <InlineMath math="\ln |H| = n \ln 2" /> により、例の個数が <InlineMath math="m \ge (1/\varepsilon)(n \ln 2 + \ln(1/\delta))" /> で、確率 <InlineMath math="1 - \delta" /> 以上で誤差が <InlineMath math="\varepsilon" /> 以下である。アルゴリズムは、例を 1 回走査するだけで、時間は <InlineMath math="O(mn)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">アルゴリズムの動きと、必要な例の個数を、数値で確かめます。</p>

            <ContentBox type="example" title="Example 6.4-4 (必要な例の個数を、具体的な数値で計算する)">
                <p><InlineMath math="n = 4" />、目標を <InlineMath math="c = x_1 \wedge x_3" /> とする。1 と判定される例が <InlineMath math="(1,0,1,0)" /> と <InlineMath math="(1,1,1,0)" /> なら、両方で 1 である変数は <InlineMath math="x_1, x_3" /> で、<InlineMath math="h = x_1 \wedge x_3 = c" /> と、正しく復元される。一方、1 と判定される例が <InlineMath math="(1,1,1,1)" /> と <InlineMath math="(1,0,1,1)" /> だけなら、両方で 1 の変数は <InlineMath math="x_1, x_3, x_4" /> で、<InlineMath math="h = x_1 \wedge x_3 \wedge x_4" /> である。<InlineMath math="h" /> が誤るのは、<InlineMath math="x_1 = x_3 = 1" /> かつ <InlineMath math="x_4 = 0" /> の点で、一様分布なら誤差は <InlineMath math="1/8" /> である。</p>
                <p className="mt-2">必要な例の個数は、<InlineMath math="n = 10" />、<InlineMath math="\varepsilon = 0.1" />、<InlineMath math="\delta = 0.05" /> のとき、<InlineMath math="10\,(10 \ln 2 + \ln 20) = 10 \times (6.931 + 2.996) = 99.3" /> なので、100 個で足りる。変数の個数が 10 倍の <InlineMath math="n = 100" /> でも、<InlineMath math="10\,(100 \ln 2 + \ln 20) \approx 723.1" /> なので、724 個で、例の個数は、<InlineMath math="n" /> にほぼ比例して増えるだけである（<InlineMath math="2^{100}" /> 通りの概念を、1 つずつ試す必要はない）。</p>
            </ContentBox>

            <p className="leading-relaxed">暗号と学習は、計算の難しさを介して、結びつきます。その全体像を、補足としてまとめます。</p>

            <ContentBox type="remark" title="暗号と学習の困難性、インパリアッツォの 5 つの世界">
                <p>暗号が安全であるためには、一方向性関数のような、逆を求めるのが難しい関数が必要です。同じ関数が、学習の困難性も与えます。すべての多項式サイズの回路を PAC 学習できるなら、擬似乱数生成器の出力を、乱数と見分けられるので、擬似乱数生成器は存在しません。つまり、「暗号が存在する」ことと、「回路が PAC 学習できる」ことは、両立しません。学習の理論の、学習できない概念の族の結果は、このように、暗号の仮定から導かれます。</p>
                <p className="mt-2">インパリアッツォ（Impagliazzo）は、計算量理論の問題の答えによって、世界が、次の 5 つの場合に分かれると説明しました。<b>Algorithmica</b>（<InlineMath math="P = \mathrm{NP}" />、あらゆる探索が易しい）、<b>Heuristica</b>（<InlineMath math="P \ne \mathrm{NP}" /> だが、平均的には、NP の問題が易しい）、<b>Pessiland</b>（平均的に難しい問題があるが、一方向性関数はない）、<b>Minicrypt</b>（一方向性関数はあるが、公開鍵暗号はない）、<b>Cryptomania</b>（公開鍵暗号がある）。私たちがどの世界にいるのかは、現在も分かっていません。</p>
            </ContentBox>

            <p className="leading-relaxed">この章で見たように、計算の難しさは、計算の限界を決めるだけでなく、近似、対話、暗号、学習といった、さまざまな場面に、形を変えて現れます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一方向性関数は、計算は易しく、逆を求めるのは、無視できない確率では成功しない関数で、存在すれば <InlineMath math="P \ne \mathrm{NP}" /> である（Definition 6.4-1、Proposition 6.4-1）。擬似乱数生成器があれば、一方向性関数がある（Proposition 6.4-2）。</li>
                    <li>PAC 学習は、例から、おそらく（確率 <InlineMath math="1 - \delta" />）、ほぼ（誤差 <InlineMath math="\varepsilon" />）正しい仮説を求める枠組みで、有限な仮説の集合なら、<InlineMath math="(1/\varepsilon)(\ln|H| + \ln(1/\delta))" /> 個の例で、一貫した仮説を出力すればよい（Definition 6.4-2、Theorem 6.4-1）。</li>
                    <li>単調な論理積は PAC 学習できる（Proposition 6.4-3）。暗号の仮定は、学習の困難性を導く。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
