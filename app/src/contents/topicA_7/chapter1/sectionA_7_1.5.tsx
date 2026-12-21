import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TransitionToComputationalSecurity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、完全秘匿な暗号には、平文と同じ長さの鍵が、毎回必要であることを見ました。この条件は、実際の通信にはあまりにも重いものです。数ギガバイトのファイルや、毎秒大量に流れる通信のすべてに、1 回限りの長大な鍵を用意して、事前に安全に共有しておくことは、現実的ではありません。</p>

            <p className="leading-relaxed">では、完全秘匿性の要求を少し緩めたらどうでしょうか。「攻撃者が現実的な時間で計算できる範囲では、暗号文から何も分からない」としても、実用上は十分です。この節では、その考え方を数学の言葉にするための、3 つの準備を行います。まず全数探索という避けられない攻撃を整理し、次に「現実的な時間で計算できる」を多項式時間で定式化し、最後に「ほとんど起こらない」を無視できる関数で定式化します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全数探索と鍵長</h2>

            <p className="leading-relaxed">鍵が短い暗号には、完全秘匿でなければ避けられない攻撃があります。すべての鍵を、1 つずつ試す方法です。平文と暗号文の対が 1 組でも手に入れば、この方法で、鍵の候補が絞り込めます。</p>

            <ContentBox type="proposition" title="Proposition 1.5-1 (全数探索)">
                <p>暗号化が決定的な暗号方式で、鍵が <InlineMath math="n" /> ビットの列であるとする。平文 <InlineMath math="m" /> と、その暗号文 <InlineMath math="c = \mathrm{Enc}_k(m)" /> が既知ならば、高々 <InlineMath math="2^n" /> 回の暗号化の計算で、<InlineMath math="\mathrm{Enc}_{k'}(m) = c" /> を満たす鍵 <InlineMath math="k'" /> の候補が、真の鍵 <InlineMath math="k" /> を含めてすべて求まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>鍵空間は <InlineMath math="2^n" /> 個の元からなる。鍵 <InlineMath math="k'" /> を 1 つずつ取り出し、<InlineMath math="\mathrm{Enc}_{k'}(m)" /> を計算して <InlineMath math="c" /> と比べる。一致した鍵 <InlineMath math="k'" /> を候補とすれば、真の鍵 <InlineMath math="k" /> は <InlineMath math="\mathrm{Enc}_k(m) = c" /> を満たすので、必ず候補に入る。試行の回数は、鍵空間の大きさ <InlineMath math="2^n" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この攻撃は、暗号の設計によらず、鍵の長さだけで決まります。したがって、鍵が十分に長ければ、全数探索は現実的ではなくなります。「十分に長い」がどれほどかを、数値で確かめましょう。</p>

            <ContentBox type="example" title="Example 1.5-1 (128 ビットの鍵の全数探索)">
                <p>1 秒に <InlineMath math="10^{18}" /> 個の鍵を試せる、仮想的に非常に速い計算機を考える。128 ビットの鍵の個数は <InlineMath math="2^{128} \approx 3.4 \times 10^{38}" /> なので、全部を調べるのに必要な時間は</p>
                <BlockMath math="\frac{3.4 \times 10^{38}}{10^{18}} = 3.4 \times 10^{20} \text{ 秒} \approx 1.1 \times 10^{13} \text{ 年}" />
                <p>である。宇宙の年齢（約 <InlineMath math="1.4 \times 10^{10}" /> 年）の約 800 倍にあたる。これに対して、56 ビットの鍵は <InlineMath math="2^{56} \approx 7.2 \times 10^{16}" /> 個なので、同じ計算機なら 0.1 秒もかからずに調べ終わる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式時間アルゴリズム</h2>

            <p className="leading-relaxed">計算量的安全性では、攻撃者を、現実的な時間で動くアルゴリズムに限定します。「現実的な時間」を、鍵の長さ <InlineMath math="n" /> を大きくしていったときの、計算時間の増え方で表します。計算時間が <InlineMath math="n" /> の多項式で抑えられるものを現実的、<InlineMath math="2^n" /> のように指数関数的に増えるものを非現実的とみなします。</p>

            <ContentBox type="definition" title="Definition 1.5-1 (安全パラメータと多項式時間アルゴリズム)">
                <p>暗号方式の強さを表す正の整数 <InlineMath math="n" /> を<b>安全パラメータ（security parameter）</b>といい、鍵の長さなどは <InlineMath math="n" /> の関数とする。アルゴリズムは、<InlineMath math="1^n" />（長さ <InlineMath math="n" /> の 1 の列）を入力として受け取り、安全パラメータを知る。</p>
                <p>アルゴリズム <InlineMath math="\mathcal{A}" /> が<b>多項式時間（polynomial time）</b>であるとは、ある多項式 <InlineMath math="p" /> が存在して、長さ <InlineMath math="\ell" /> の入力に対する計算のステップ数が、つねに <InlineMath math="p(\ell)" /> 以下であることをいう。ステップごとに公平なコインを投げて、その結果を使うアルゴリズムを<b>確率的アルゴリズム</b>といい、多項式時間の確率的アルゴリズムを<b>確率的多項式時間（probabilistic polynomial time、PPT）</b>のアルゴリズムという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-2 (多項式時間と、そうでないアルゴリズム)">
                <p>(1) 長さ <InlineMath math="n" /> のビット列どうしの XOR や、<InlineMath math="n" /> ビットの整数の加算は、<InlineMath math="O(n)" /> ステップの多項式時間アルゴリズムである。ワンタイムパッドの暗号化は、これにあたる。</p>
                <p className="mt-2">(2) <InlineMath math="n" /> ビットの整数 <InlineMath math="N" /> の素因数分解を、<InlineMath math="2, 3, \ldots, \lfloor \sqrt{N} \rfloor" /> での試し割りで行うと、最悪で約 <InlineMath math="\sqrt{N} \approx 2^{n/2}" /> 回の割り算が必要で、<InlineMath math="n" /> の多項式では抑えられない。したがって、これは多項式時間のアルゴリズムではない。</p>
                <p className="mt-2">(3) ミラー＝ラビン素数判定法は、乱数を使うので確率的アルゴリズムで、<InlineMath math="n" /> ビットの整数に対して多項式時間で動くので、PPT のアルゴリズムである。</p>
            </ContentBox>

            <p className="leading-relaxed">暗号を実装する人たちは、暗号化と復号が、効率よく計算できることを求めます。したがって、暗号方式のアルゴリズム <InlineMath math="(\mathrm{Gen}, \mathrm{Enc}, \mathrm{Dec})" /> も PPT です。一方、攻撃者についても、PPT の計算しかできないと仮定します。PPT の暗号方式が、PPT の攻撃者に対して安全である、という形で、安全性を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無視できる関数</h2>

            <p className="leading-relaxed">計算量的安全性では、攻撃者の成功確率が 0 であることまでは要求しません。たとえば、128 ビットの鍵をでたらめに当てる確率 <InlineMath math="2^{-128}" /> は、0 ではありません。このような、実用上は起こらない確率を、「無視できる」と定義します。</p>

            <ContentBox type="definition" title="Definition 1.5-2 (無視できる関数)">
                <p>関数 <InlineMath math="f : \mathbb{N} \to \mathbb{R}_{\ge 0}" /> が<b>無視できる（negligible）</b>とは、任意の正の整数 <InlineMath math="c" /> に対して、ある <InlineMath math="N_c" /> が存在して、</p>
                <BlockMath math="f(n) < \frac{1}{n^c} \qquad (n > N_c)" />
                <p>が成り立つことをいう。すなわち、<InlineMath math="n \to \infty" /> のとき、任意の多項式の逆数より速く 0 に収束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-3 (無視できる関数とできない関数)">
                <p>(1) <InlineMath math="f(n) = 2^{-n}" /> は無視できる。任意の <InlineMath math="c" /> に対して、<InlineMath math="n^c / 2^n \to 0" /> なので、十分大きな <InlineMath math="n" /> で <InlineMath math="2^{-n} < n^{-c}" /> となる。</p>
                <p className="mt-2">(2) <InlineMath math="f(n) = n^{-\log_2 n} = 2^{-(\log_2 n)^2}" /> も無視できる。<InlineMath math="n > 2^c" /> のとき <InlineMath math="\log_2 n > c" /> なので、<InlineMath math="f(n) = n^{-\log_2 n} < n^{-c}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="f(n) = 1/n^{10}" /> は無視できない。<InlineMath math="c = 10" /> に対して <InlineMath math="f(n) < n^{-10}" /> が、どの <InlineMath math="n" /> でも成り立たないからである。</p>
            </ContentBox>

            <p className="leading-relaxed">無視できる関数の族は、安全性の証明で、何度も計算に使います。2 つの無視できる関数の和や、無視できる関数に多項式を掛けたものが、また無視できることを確かめておきます。これによって、攻撃者が多項式回、試行を繰り返しても、成功確率は無視できる量のままです。</p>

            <ContentBox type="proposition" title="Proposition 1.5-2 (無視できる関数の閉包性)">
                <p><InlineMath math="f, g" /> が無視できる関数で、<InlineMath math="p" /> が多項式のとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="f + g" /> は無視できる。</p>
                <p>(2) <InlineMath math="p \cdot f" /> は無視できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 任意の <InlineMath math="c" /> に対して、<InlineMath math="f" /> と <InlineMath math="g" /> が、ともに <InlineMath math="n^{-(c+1)}" /> より小さくなる <InlineMath math="N" /> がある。このとき <InlineMath math="n > \max(N, 2)" /> で、<InlineMath math="f(n) + g(n) < 2 n^{-(c+1)} \le n^{-c}" /> である。</p>
                <p className="mt-2">(2) 多項式 <InlineMath math="p" /> は、ある <InlineMath math="d" /> と <InlineMath math="N_0" /> について、<InlineMath math="n > N_0" /> で <InlineMath math="p(n) \le n^d" /> を満たす。任意の <InlineMath math="c" /> に対して、<InlineMath math="f(n) < n^{-(c+d)}" /> となる <InlineMath math="N_1" /> がある。<InlineMath math="n > \max(N_0, N_1)" /> で、<InlineMath math="p(n) f(n) < n^d \cdot n^{-(c+d)} = n^{-c}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="これからの安全性の形">
                <p>この節で用意した道具を使うと、第 2 章以降の安全性の定義は、すべて次の形になります。「確率的多項式時間のどんな攻撃者に対しても、攻撃の成功確率が、当てずっぽうの確率 1/2 より、無視できる量しか大きくない」。この定義は、完全秘匿性（Proposition 1.3-2）を、攻撃者を PPT に限り、成功確率に無視できる誤差を許して緩めたものになっています。</p>
                <p className="mt-2">なお、この定義は、特定の数値（たとえば「128 ビットの鍵なら安全」）ではなく、<InlineMath math="n" /> が大きくなる極限の振る舞いを述べるものです。実際に使う鍵の長さは、既知の最良の攻撃の計算量から、別に決めます。この漸近的な定義のおかげで、安全性の証明は、特定のパラメータに依存しない形で述べられます。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、古典暗号の解読から出発して、暗号方式の形式的な定義、完全秘匿性、ワンタイムパッドとその限界、計算量的安全性の準備までを学びました。次の第 2 章では、短い鍵から長い擬似乱数（ぎじらんすう）列を作る擬似乱数生成器を定義し、鍵が短くても、計算量の仮定のもとで安全な暗号が作れることを示します。</p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>鍵が <InlineMath math="n" /> ビットの暗号は、平文と暗号文の対があれば、<InlineMath math="2^n" /> 回の試行で全数探索できる（Proposition 1.5-1）。</li>
                    <li>攻撃者と暗号方式を、確率的多項式時間のアルゴリズムとして定式化する（Definition 1.5-1）。</li>
                    <li>無視できる関数は、任意の多項式の逆数より速く 0 に収束する。和と多項式倍で閉じている（Definition 1.5-2、Proposition 1.5-2）。</li>
                    <li>計算量的安全性は、PPT の攻撃者の成功確率が、当てずっぽうより無視できる量しか大きくないこと。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
