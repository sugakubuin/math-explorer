import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4192 } from '../figures/Figures';

export default function PathRegularity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の拡張定理は、各時刻の分布を指定どおりにした過程を作りました。しかし道は、時刻ごとに無関係に跳び回っているかもしれません。物理の運動や価格の変動を表すには、道が連続か、少なくとも跳びが分離している必要があります。</p>

            <p className="leading-relaxed">そのための方法は、修正をとることです。修正は有限次元分布を変えないので、指定した分布を保ったまま道を整えられます。この節では、増分のモーメントから連続な修正をつくる定理と、跳びを許す場合の修正定理を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コルモゴロフの連続性定理</h2>

            <p className="leading-relaxed">増分 <InlineMath math="X_t - X_s" /> が平均的に小さければ、道は連続にできそうです。ただし、1次元の時間では指数が <InlineMath math="1" /> より大きいことが必要です。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (ヘルダー連続性)">
                <p>区間上の関数 <InlineMath math="f" /> が指数 <InlineMath math="\gamma \in (0, 1]" /> の<b>ヘルダー連続</b>（Hölder continuous）であるとは、定数 <InlineMath math="K" /> があって次が成り立つことをいう。</p>
                <BlockMath math="|f(t) - f(s)| \leq K |t - s|^\gamma" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (平方根)">
                <p><InlineMath math="f(t) = \sqrt{t}" /> は <InlineMath math="[0,1]" /> 上で指数 <InlineMath math="1/2" /> のヘルダー連続である。<InlineMath math="t > s" /> のとき <InlineMath math="\sqrt{t} - \sqrt{s} \leq \sqrt{t - s}" /> だからである。指数 <InlineMath math="1" /> では成り立たない。<InlineMath math="s = 0" /> とすると <InlineMath math="\sqrt{t}/t" /> が有界でないからである。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の証明は、2進の点の上で隣どうしの差をすべて抑え、そこから全体の差を組み立てるというものです。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (コルモゴロフの連続性定理)">
                <p>過程 <InlineMath math="(X_t)_{t \in [0,1]}" /> に対して、正の定数 <InlineMath math="\alpha, \beta, C" /> があり、すべての <InlineMath math="s, t" /> で</p>
                <BlockMath math="E|X_t - X_s|^\alpha \leq C |t - s|^{1 + \beta}" />
                <p className="mt-2">が成り立つとする。このとき、任意の <InlineMath math="\gamma \in (0, \beta/\alpha)" /> に対して、道が指数 <InlineMath math="\gamma" /> のヘルダー連続である修正が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D_n = \{ k 2^{-n} : 0 \leq k \leq 2^n \}" /> とする。<InlineMath math="D_n" /> の隣り合う2点の差が <InlineMath math="2^{-\gamma n}" /> を超える事象を <InlineMath math="A_n" /> とする。マルコフの不等式と仮定より</p>
                <BlockMath math="P(A_n) \leq 2^n \cdot C 2^{-n(1+\beta)} \cdot 2^{\gamma \alpha n} = C 2^{-n(\beta - \alpha \gamma)}" />
                <p className="mt-2">である。和が有限なので、ボレル・カンテリの補題より、確率 <InlineMath math="1" /> で、ある <InlineMath math="N" /> 以降の <InlineMath math="A_n" /> は起こらない。</p>
                <p className="mt-2">このとき <InlineMath math="s < t" /> を2進点の和集合 <InlineMath math="D" /> の点で <InlineMath math="t - s \leq 2^{-N}" /> とし、<InlineMath math="2^{-m-1} < t - s \leq 2^{-m}" /> とする。<InlineMath math="s" /> と <InlineMath math="t" /> を、それぞれ粗い段階の点から順に細かい段階の点へと近づけていくと、間は段階 <InlineMath math="m+1" /> の隣接差を高々2回使い、それより細かい段階では両端でそれぞれ高々1回ずつ使うことで結べる。したがって</p>
                <BlockMath math="|X_t - X_s| \leq 2 \sum_{n > m} 2^{-\gamma n} \leq K |t - s|^\gamma" />
                <p className="mt-2">となる定数 <InlineMath math="K" /> がある。よって <InlineMath math="X" /> は <InlineMath math="D" /> 上で一様連続であり、<InlineMath math="\displaystyle Y_t = \lim X_s" />（<InlineMath math="s \in D" />、<InlineMath math="s \to t" />）が定まって指数 <InlineMath math="\gamma" /> のヘルダー連続になる。<InlineMath math="K" /> は、離れた2点を長さ <InlineMath math="2^{-N}" /> 以下の区間に分けて大きくとればよい。例外の事象では <InlineMath math="Y = 0" /> とする。</p>
                <p className="mt-2">最後に、<InlineMath math="s_k \to t" /> のとき、仮定より <InlineMath math="X_{s_k} \to X_t" /> は確率収束し、定義より <InlineMath math="X_{s_k} \to Y_t" /> は概収束する。よって <InlineMath math="P(X_t = Y_t) = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>2進点の段階を細かくしながら隣どうしの差を抑え、それを積み重ねて任意の2点の差を評価する。</>}>
                <Fig4192 />
            </Figure>

            <p className="leading-relaxed">指数に余分の <InlineMath math="\beta" /> があることが本質的です。増分の平均が <InlineMath math="|t - s|" /> の1乗でしかないと、跳びのある過程も含まれてしまいます。</p>

            <ContentBox type="example" title="Example 1.3-2 (ポアソン型の跳び)">
                <p><InlineMath math="U" /> を一様分布とし、<InlineMath math="X_t = 1" />（<InlineMath math="t \geq U" />）、それ以外で <InlineMath math="0" /> とする。<InlineMath math="E|X_t - X_s|^\alpha = P(s < U \leq t) = t - s" /> だから、<InlineMath math="\beta = 0" /> に当たる。道は時刻 <InlineMath math="U" /> で跳び、連続な修正は存在しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">右連続で左極限をもつ修正</h2>

            <p className="leading-relaxed">跳びを持つ過程には、右連続で、各点で左極限をもつ道がふさわしい形です。フランス語の頭文字から càdlàg（カドラグ）と呼ばれます。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (右連続左極限と確率連続)">
                <p>道が各点で右連続で左極限をもつとき、その道は<b>右連続左極限</b>（càdlàg、RCLL）であるという。過程 <InlineMath math="X" /> が各 <InlineMath math="t" /> で <InlineMath math="s \to t" /> のとき <InlineMath math="X_s \to X_t" /> と確率収束するならば、<b>確率連続</b>（stochastically continuous、continuity in probability）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (1回だけ跳ぶ過程)">
                <p>上の <InlineMath math="X_t = 1_{\{ U \leq t \}}" /> の道は右連続左極限である。<InlineMath math="P(|X_t - X_s| > 0) = |t - s|" /> だから確率連続でもある。確率連続性は「決まった時刻で跳ぶ確率が <InlineMath math="0" />」を意味し、道の連続性より弱い。</p>
            </ContentBox>

            <p className="leading-relaxed">右連続左極限の修正をつくるには、道の振動回数を数えます。区間 <InlineMath math="(a, b)" /> を下から上に渡る回数を上向き横断数といいます。時刻の有限集合 <InlineMath math="t_1 < \cdots < t_n" /> で、<InlineMath math="a" /> 以下の値の後に <InlineMath math="b" /> 以上の値をとる回数の最大数を <InlineMath math="U(a,b)" /> と書き、可算集合については有限部分集合にわたる上限と定めます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (右連続左極限をもつ修正)">
                <p><InlineMath math="X = (X_t)_{t \geq 0}" /> は確率連続とし、<InlineMath math="D" /> を非負の2進有理数の全体とする。確率 <InlineMath math="1" /> で、すべての <InlineMath math="T" /> と有理数 <InlineMath math="a < b" /> について、<InlineMath math="D \cap [0,T]" /> 上の <InlineMath math="X" /> は有界で横断数 <InlineMath math="U(a,b)" /> が有限であるとする。このとき <InlineMath math="X" /> は右連続左極限をもつ修正をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>仮定の成り立つ事象の上で考える。ある <InlineMath math="t" /> で <InlineMath math="s \downarrow t" />（<InlineMath math="s \in D" />）の極限がないとすると、有界だから上極限と下極限が異なり、その間の有理数 <InlineMath math="a < b" /> を無限回横断して矛盾する。左からの極限も同様に存在する。</p>
                <p className="mt-2"><InlineMath math="Y_t" /> を <InlineMath math="s \downarrow t" />（<InlineMath math="s \in D" />、<InlineMath math="s > t" />）の極限とする。任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta > 0" /> があり、<InlineMath math="s \in D \cap (t, t+\delta)" /> で <InlineMath math="|X_s - Y_t| < \varepsilon" /> となる。<InlineMath math="u \in (t, t+\delta)" /> の <InlineMath math="Y_u" /> はそのような値の極限だから <InlineMath math="|Y_u - Y_t| \leq \varepsilon" /> で、右連続である。左極限の存在も同じ方法で示される。</p>
                <p className="mt-2">例外の事象では <InlineMath math="Y = 0" /> とする。<InlineMath math="X_s \to Y_t" /> は概収束し、確率連続性より <InlineMath math="X_s \to X_t" /> と確率収束するので、<InlineMath math="Y_t = X_t" /> がほとんど確実に成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">横断数の有限性は、次の章でマルチンゲールについて確かめます。そこでは上向き横断数の平均が、簡単な不等式で抑えられます。</p>

            <ContentBox type="remark" title="修正定理の使い分け">
                <p>増分のモーメントが <InlineMath math="|t-s|^{1+\beta}" /> の形で抑えられればコルモゴロフの定理で連続な道が、横断回数が制御できれば右連続左極限の道が得られます。ブラウン運動は前者、ポアソン過程は後者の代表です。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの修正定理は、仮定の形がまったく違いますが、まず可算個の時刻の上で道を調べ、そこから全体を組み立てるという方針は共通しています。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>増分の <InlineMath math="\alpha" /> 次モーメントが <InlineMath math="|t-s|^{1+\beta}" /> 以下ならば、指数 <InlineMath math="\beta/\alpha" /> 未満のヘルダー連続な修正がある。</li>
                    <li>確率連続で横断回数が有限ならば、右連続左極限の修正がある。</li>
                    <li>修正は有限次元分布を変えない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
