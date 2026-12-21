import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function ProbabilisticComputationAndBPP() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでの機械は、決定性か、非決定性のどちらかでした。もう 1 つの重要な計算の形は、コイン投げのような乱数を使って、確率的に答えを出す計算です。乱数を使うアルゴリズムは、実際にも、素数判定や、行列の積の検算、多項式が恒等的に 0 かどうかの判定など、多くの場面で、決定性のアルゴリズムより、簡単で速いことがあります。</p>

            <p className="leading-relaxed">この節では、乱数を使う機械のクラス BPP、RP を定め、誤り確率を、いくらでも小さくできること（増幅）を示します。そのうえで、BPP が、前の節の回路のクラス <InlineMath math="P/\mathrm{poly}" /> と、多項式階層の第 2 段 <InlineMath math="\Sigma_2^p \cap \Pi_2^p" /> に含まれることを証明します。確率の記号は、§5.2 で用意したものを使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率的機械と BPP</h2>

            <p className="leading-relaxed">乱数を使う計算を、次のように定式化します。機械には、入力のほかに、乱数の列を、第 2 の入力として与えます。乱数の列は、各ビットが、独立に、0 と 1 を、確率 1/2 ずつでとるものとします。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (確率的機械、BPP、RP)">
                <p><b>確率的チューリング機械</b>とは、入力 <InlineMath math="x" /> と、一様な乱数の列 <InlineMath math="r \in \{0, 1\}^{p(|x|)}" /> を受け取る、多項式時間の決定性機械 <InlineMath math="M(x, r)" /> である（<InlineMath math="p" /> は多項式）。<InlineMath math="r" /> を一様に選んだときの、受理する確率を <InlineMath math="\Pr_r[M(x, r) = 1]" /> と書く。</p>
                <p>言語 <InlineMath math="L" /> が <b>BPP</b> に属するとは、確率的機械 <InlineMath math="M" /> があって、すべての <InlineMath math="x" /> について、次が成り立つことをいう。</p>
                <BlockMath math="\begin{aligned} x \in L &\Rightarrow \Pr_r[M(x, r) = 1] \ge 2/3 \\ x \notin L &\Rightarrow \Pr_r[M(x, r) = 1] \le 1/3 \end{aligned}" />
                <p><b>RP</b> に属するとは、同様の <InlineMath math="M" /> で、<InlineMath math="x \in L \Rightarrow \Pr_r[M(x, r) = 1] \ge 2/3" /> かつ <InlineMath math="x \notin L \Rightarrow \Pr_r[M(x, r) = 1] = 0" /> となることをいう（誤りが、片側にしかない）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (行列の積の検算)">
                <p>3 つの <InlineMath math="n \times n" /> 行列 <InlineMath math="A, B, C" /> について、<InlineMath math="AB = C" /> かどうかを、調べたい。行列の積を、まじめに計算すると、<InlineMath math="O(n^3)" /> 回の演算がかかるが、次の方法なら <InlineMath math="O(n^2)" /> 回で済む。乱数のベクトル <InlineMath math="v \in \{0, 1\}^n" /> を選び、<InlineMath math="A(Bv)" /> と <InlineMath math="Cv" /> を計算して比べる（行列とベクトルの積は <InlineMath math="O(n^2)" /> 回）。<InlineMath math="AB = C" /> ならば、必ず等しい。</p>
                <p className="mt-2"><InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}" />、<InlineMath math="B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" />、<InlineMath math="C = \begin{pmatrix} 2 & 1 \\ 4 & 4 \end{pmatrix}" /> とする。実際の積は <InlineMath math="AB = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}" /> で、<InlineMath math="C" /> と第 2 行第 2 列が異なる。<InlineMath math="v = (1, 0)" /> では、<InlineMath math="A(Bv) = A(0, 1) = (2, 4)" /> と <InlineMath math="Cv = (2, 4)" /> が等しく、誤りを見逃す。<InlineMath math="v = (0, 1)" /> では、<InlineMath math="A(1, 0) = (1, 3)" /> と <InlineMath math="Cv = (1, 4)" /> が異なり、誤りを見つける。<InlineMath math="v = (1, 1)" /> も見つけ、<InlineMath math="v = (0, 0)" /> は見逃す。4 通りのうち 2 通りを見逃すので、見逃す確率は <InlineMath math="1/2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般に、<InlineMath math="D = AB - C \ne 0" /> のとき、<InlineMath math="D" /> のある行 <InlineMath math="d" /> は、0 でない成分 <InlineMath math="d_j" /> をもつ。ほかの成分の <InlineMath math="v_i" /> を決めたとき、<InlineMath math="d \cdot v = 0" /> となる <InlineMath math="v_j" /> は、0 か 1 の高々 1 つなので、見逃す確率は、高々 1/2 です。この確率は、くり返せば、いくらでも小さくできます。このことを、次の項で調べます。まず、クラスの間の基本的な関係です。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (P、RP、BPP、NP の関係)">
                <BlockMath math="P \subseteq \mathrm{RP} \subseteq \mathrm{BPP}, \qquad \mathrm{RP} \subseteq \mathrm{NP}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L \in P" /> ならば、乱数 <InlineMath math="r" /> を無視して <InlineMath math="L" /> を判定する決定性機械が、確率 0 または 1 で答えるので、<InlineMath math="L \in \mathrm{RP}" /> である。<InlineMath math="L \in \mathrm{RP}" /> ならば、<InlineMath math="x \in L" /> のとき確率 <InlineMath math="2/3" /> 以上で受理し、<InlineMath math="x \notin L" /> のとき確率 0 で受理するので、<InlineMath math="L \in \mathrm{BPP}" /> の条件をみたす。<InlineMath math="L \in \mathrm{RP}" /> に対して、証明書を乱数列 <InlineMath math="r" /> とする。<InlineMath math="x \in L" /> のとき、受理する <InlineMath math="r" /> が存在し、<InlineMath math="x \notin L" /> のとき、受理する <InlineMath math="r" /> は存在しない。検証は <InlineMath math="M(x, r)" /> の実行で、多項式時間である。よって <InlineMath math="L \in \mathrm{NP}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">誤り確率の増幅</h2>

            <p className="leading-relaxed">BPP の定義の、2/3 と 1/3 という数値に、特別な意味はありません。独立にくり返して、多数決をとれば、誤り確率は、指数的に小さくなります。</p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (多数決による増幅)">
                <p>確率的機械 <InlineMath math="M" /> が、すべての入力で、誤り確率 <InlineMath math="1/3" /> 以下であるとする。<InlineMath math="M" /> を、独立な乱数で <InlineMath math="m" /> 回実行して、多数決をとった答えの誤り確率は、<InlineMath math="(0.95)^m" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各回の実行が誤る確率は <InlineMath math="1/3" /> 以下で、回ごとに独立である。多数決が誤るのは、誤りの回数が <InlineMath math="m/2" /> 以上のときである。誤りの回数が <InlineMath math="k" /> となる回数の選び方は <InlineMath math="\binom{m}{k}" /> 通りで、その各々の確率は、<InlineMath math="(1/3)^k (2/3)^{m-k} = 2^{m-k}/3^m" /> 以下である。<InlineMath math="k \ge m/2" /> のとき、<InlineMath math="2^{m-k} \le 2^{m/2}" /> なので、誤る確率は、次のように押さえられる。</p>
                <BlockMath math="\sum_{k \ge m/2} \binom{m}{k} \frac{2^{m-k}}{3^m} \le 2^m \cdot \frac{2^{m/2}}{3^m} = \Bigl(\frac{2\sqrt{2}}{3}\Bigr)^m" />
                <p className="mt-2"><InlineMath math="2\sqrt{2}/3 = 0.9428\ldots < 0.95" /> なので、誤り確率は <InlineMath math="(0.95)^m" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>誤り確率の増幅。入力 <InlineMath math="x" /> に対して、<InlineMath math="M" /> を、独立な乱数 <InlineMath math="r_1, \ldots, r_m" /> で <InlineMath math="m" /> 回実行し、多数決をとる。1 回の誤りが <InlineMath math="1/3" /> 以下でも、多数決の誤りは <InlineMath math="0.95^m" /> 以下になる。</>}>
                <Fig5_3_1 />
            </Figure>

            <p className="leading-relaxed">Lemma 5.3-1 を使えば、誤り確率を、入力の長さの多項式個のビットで表せる範囲で、指数的に小さくできます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (誤り確率の増幅)">
                <p><InlineMath math="L \in \mathrm{BPP}" /> と、任意の多項式 <InlineMath math="q" /> について、<InlineMath math="L" /> を、誤り確率が <InlineMath math="2^{-q(n)}" /> 以下の確率的機械で判定できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L" /> を判定する確率的機械 <InlineMath math="M" /> をとる。<InlineMath math="m = \lceil 14\, q(n) \rceil" /> として、<InlineMath math="M" /> を <InlineMath math="m" /> 回、独立な乱数で実行し、多数決をとる新しい機械 <InlineMath math="M'" /> を作る。<InlineMath math="\log_2 (1/0.95) = 0.0740\ldots > 1/14" /> なので、<InlineMath math="(0.95)^m \le 2^{-m/14} \le 2^{-q(n)}" /> である。Lemma 5.3-1 により、<InlineMath math="M'" /> の誤り確率は <InlineMath math="2^{-q(n)}" /> 以下である。<InlineMath math="M'" /> の実行時間は <InlineMath math="M" /> の <InlineMath math="m" /> 倍、必要な乱数のビット数も <InlineMath math="m" /> 倍で、どちらも多項式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">必要な回数を、具体的な数で見積もります。</p>

            <ContentBox type="example" title={<span>Example 5.3-2 (誤りを <InlineMath math="2^{-100}" /> 以下にするための回数)</span>}>
                <p>誤り確率を <InlineMath math="2^{-100}" /> 以下にするために必要な回数 <InlineMath math="m" /> を、Lemma 5.3-1 の評価 <InlineMath math="(0.95)^m \le 2^{-100}" /> から求める。両辺の対数をとると、<InlineMath math="m \ge 100 / \log_2 (1/0.95) = 100 / 0.0740 \approx 1351.4" /> となる。多数決を、奇数回で行うので、<InlineMath math="m = 1353" /> 回とすればよい。</p>
                <p className="mt-2">1 回の誤りが <InlineMath math="1/3" /> のアルゴリズムを、約 1353 回くり返すと、誤りが <InlineMath math="2^{-100} \approx 10^{-30}" /> 以下になる。この確率は、計算機のハードウェアの誤りが起こる確率より、はるかに小さい。より精密な評価（チェルノフ限界）を使っても、必要な回数は約 1200 回で、大きくは変わらない。1 回の誤りが一定の値以下であれば、誤りを入力の長さの多項式個のビットで小さくするのに、多項式回で足りる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">BPP と他のクラス</h2>

            <p className="leading-relaxed">誤り確率を、<InlineMath math="2^{-n}" /> より小さくできるということは、長さ <InlineMath math="n" /> のすべての入力に対して、「ほとんどすべての乱数列が、正しい」ことを意味します。入力の個数が <InlineMath math="2^n" /> 個であっても、合併上界を使えば、「すべての入力に対して正しい」乱数列が、少なくとも 1 つ存在すると分かります。この乱数列を、回路に埋め込めば、BPP の計算を、多項式サイズの回路族で表せます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (アドルマンの定理)">
                <p><InlineMath math="\mathrm{BPP} \subseteq P/\mathrm{poly}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L \in \mathrm{BPP}" /> とする。Theorem 5.3-1 により、誤り確率が <InlineMath math="2^{-(n+1)}" /> 以下の確率的機械 <InlineMath math="M'" /> がある。乱数列の長さを <InlineMath math="p(n)" /> とする。長さ <InlineMath math="n" /> の入力 <InlineMath math="x" /> について、<InlineMath math="M'(x, r)" /> が誤る <InlineMath math="r" /> の集合を <InlineMath math="B_x" /> とおくと、<InlineMath math="|B_x| \le 2^{-(n+1)} 2^{p(n)}" /> である。合併上界により、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \Bigl|\bigcup_{|x| = n} B_x\Bigr| &\le 2^n \cdot 2^{-(n+1)} \cdot 2^{p(n)} \\ &= \frac{1}{2} \cdot 2^{p(n)} < 2^{p(n)} \end{aligned}" />
                <p className="mt-2">したがって、どの <InlineMath math="B_x" /> にも属さない <InlineMath math="r_n \in \{0, 1\}^{p(n)}" /> が存在する。この <InlineMath math="r_n" /> に対しては、長さ <InlineMath math="n" /> のすべての <InlineMath math="x" /> で <InlineMath math="M'(x, r_n)" /> が正しい。回路 <InlineMath math="C_n" /> を、<InlineMath math="r_n" /> を定数として埋め込み、<InlineMath math="M'(x, r_n)" /> を計算する回路とする。Theorem 5.1-2 の構成により、<InlineMath math="C_n" /> は多項式サイズで、<InlineMath math="C_n(x) = 1 \iff x \in L" /> である。よって <InlineMath math="L \in P/\mathrm{poly}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、BPP が、多項式階層の低い段に入ることを示します。乱数列の空間 <InlineMath math="\{0, 1\}^m" /> の中で、受理する乱数列の集合は、「x が言語に属すれば、ほとんど全体」、「属さなければ、ごくわずか」です。この集合を、排他的論理和で少しだけ「ずらした」集合の、合併が、全体を覆えるかどうかを、量化子 2 つで表します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (シプサー＝ガーチ＝ローターマンの定理)">
                <p><InlineMath math="\mathrm{BPP} \subseteq \Sigma_2^p \cap \Pi_2^p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L \in \mathrm{BPP}" /> とする。Theorem 5.3-1 により、誤り確率が <InlineMath math="2^{-n}" /> 以下の確率的機械 <InlineMath math="M" />（乱数列の長さ <InlineMath math="m = p(n)" />）がある。入力 <InlineMath math="x" />（長さ <InlineMath math="n \ge 2" />）について、<InlineMath math="A_x = \{r \in \{0, 1\}^m \mid M(x, r) = 1\}" /> とおく。<InlineMath math="x \in L" /> ならば <InlineMath math="|A_x| \ge (1 - 2^{-n}) 2^m" />、<InlineMath math="x \notin L" /> ならば <InlineMath math="|A_x| \le 2^{-n} 2^m" /> である。語 <InlineMath math="u \in \{0, 1\}^m" /> に対して、<InlineMath math="A_x \oplus u = \{r \oplus u \mid r \in A_x\}" /> と書く（<InlineMath math="\oplus" /> は各ビットの排他的論理和）。次を示す。<InlineMath math="n" /> が十分大きいとき、<InlineMath math="x \in L" /> であることは、次と同値である。</p>
                <BlockMath math="\exists u_1, \ldots, u_m\ \ \forall r\ \ \bigvee_{i=1}^{m} M(x, r \oplus u_i) = 1" />
                <p className="mt-2">すなわち、<InlineMath math="m" /> 個のずらし <InlineMath math="A_x \oplus u_i" /> の合併が、<InlineMath math="\{0, 1\}^m" /> の全体になることである。</p>
                <p className="mt-2">(<InlineMath math="x \notin L" /> のとき) 各 <InlineMath math="A_x \oplus u_i" /> の大きさは <InlineMath math="|A_x| \le 2^{-n} 2^m" /> なので、<InlineMath math="m" /> 個の合併の大きさは、<InlineMath math="m \cdot 2^{-n} \cdot 2^m < 2^m" /> である（<InlineMath math="m" /> は <InlineMath math="n" /> の多項式なので、十分大きな <InlineMath math="n" /> で <InlineMath math="m < 2^n" />）。どんな <InlineMath math="u_1, \ldots, u_m" /> についても、覆われない <InlineMath math="r" /> があり、右辺は成り立たない。</p>
                <p className="mt-2">(<InlineMath math="x \in L" /> のとき) <InlineMath math="u_1, \ldots, u_m" /> を、独立に一様に選ぶ。固定した <InlineMath math="r" /> について、<InlineMath math="r \oplus u_i" /> は一様なので、<InlineMath math="r \oplus u_i \notin A_x" /> である確率は <InlineMath math="2^{-n}" /> 以下であり、<InlineMath math="r" /> がどの <InlineMath math="A_x \oplus u_i" /> にも属さない確率は、独立性により <InlineMath math="2^{-nm}" /> 以下である。<InlineMath math="r" /> は <InlineMath math="2^m" /> 通りなので、合併上界により、覆われない <InlineMath math="r" /> が存在する確率は、<InlineMath math="2^m \cdot 2^{-nm} = 2^{-(n-1)m} < 1" /> である。したがって、すべての <InlineMath math="r" /> を覆う <InlineMath math="u_1, \ldots, u_m" /> が存在する。</p>
                <p className="mt-2">右辺の述語は、<InlineMath math="M" /> を <InlineMath math="m" /> 回実行するだけなので、多項式時間で判定でき、量化記号は <InlineMath math="\exists, \forall" /> の順なので、<InlineMath math="L \in \Sigma_2^p" /> である（有限個の小さい <InlineMath math="n" /> は、表で処理できる）。BPP は補集合で閉じる（答えを反転すればよい）ので、<InlineMath math="\overline{L} \in \Sigma_2^p" /> であり、Proposition 4.4-1 (1) により <InlineMath math="L \in \Pi_2^p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ずらしの個数と覆う大きさを、小さな数で確かめます。</p>

            <ContentBox type="example" title="Example 5.3-3 (ずらしの個数の見積もり)">
                <p><InlineMath math="n = 10" />、乱数列の長さ <InlineMath math="m = 20" /> とする。誤り確率が <InlineMath math="2^{-10}" /> 以下なので、<InlineMath math="x \notin L" /> のとき <InlineMath math="|A_x| \le 2^{20} / 2^{10} = 1024" /> である。20 個のずらしの合併は、高々 <InlineMath math="20 \times 1024 = 20480" /> で、全体の <InlineMath math="2^{20} = 1048576" /> の約 2% にすぎず、全体を覆えない。</p>
                <p className="mt-2"><InlineMath math="x \in L" /> のときは、<InlineMath math="r" /> が 20 個のずらしのどれにも覆われない確率は、<InlineMath math="(2^{-10})^{20} = 2^{-200}" /> 以下で、<InlineMath math="2^{20}" /> 個の <InlineMath math="r" /> のどれかが覆われない確率は、<InlineMath math="2^{20} \cdot 2^{-200} = 2^{-180}" /> 以下である。実質的に、ランダムに選んだ 20 個のずらしが、ほとんど確実に、全体を覆う。</p>
            </ContentBox>

            <p className="leading-relaxed">BPP と P の関係について、現在わかっていることをまとめます。</p>

            <ContentBox type="remark" title="P = BPP という予想と、多項式恒等性検定">
                <p>BPP は、実際には、P と等しいと、広く予想されています。次の節で示すように、十分に計算の難しい関数が存在すれば、乱数を決定的な計算で置き換えられるからです。ところが、この予想は、証明されていません。BPP に属する問題のうち、P に属すると分かっていない代表的なものが、<b>多項式恒等性検定</b>です。算術回路（足し算とかけ算でできた回路）が与えられたとき、その回路が計算する多項式が、恒等的に 0 かどうかを判定する問題です。乱数で値を代入して調べれば、誤り確率の小さい確率的アルゴリズムができます（シュワルツ＝ジッペルの補題）が、決定的な多項式時間のアルゴリズムは、知られていません。</p>
                <p className="mt-2">この問題を、決定的に解くことと、回路の下界を示すことは、深く結びついています。この問題に、決定的な多項式時間のアルゴリズムがあれば、ある関数が、小さい回路で計算できないことが従う、という結果が知られています（カバネッツ＝インパリアッツォ）。乱数を取り除くことは、計算の難しさを証明することと、表裏一体なのです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、乱数を、短い種から作る、擬似（ぎじ）乱数生成器によって、乱数を、決定的な計算で置き換える方法を調べます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>乱数を使う多項式時間の機械で、誤り確率が 1/3 以下の言語のクラスが BPP、片側の誤りのみのクラスが RP で、<InlineMath math="P \subseteq \mathrm{RP} \subseteq \mathrm{BPP}" />、<InlineMath math="\mathrm{RP} \subseteq \mathrm{NP}" /> である（Definition 5.3-1、Proposition 5.3-1）。</li>
                    <li>独立な実行の多数決で、誤り確率は指数的に小さくできる（Lemma 5.3-1、Theorem 5.3-1）。</li>
                    <li>誤りを <InlineMath math="2^{-n}" /> より小さくして、合併上界で、すべての入力で正しい乱数列を見つけると、<InlineMath math="\mathrm{BPP} \subseteq P/\mathrm{poly}" /> である（Theorem 5.3-2）。乱数列の集合を、少数のずらしで覆うことで、<InlineMath math="\mathrm{BPP} \subseteq \Sigma_2^p \cap \Pi_2^p" /> である（Theorem 5.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
