import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1 } from '../figures/Figures';

export default function DataProcessingAndFano() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">受け取った信号に、どんなに巧妙な計算を施しても、もとの信号についての情報が増えることはありません。計算は、すでに受け取った情報を、取り出しやすい形に整理するだけです。この当たり前に見える事実が、データ処理不等式です。通信の理論では、「どんな復号法を使っても、これ以上は誤りを減らせない」という限界の証明に、この不等式が働きます。</p>

            <p className="leading-relaxed">もう 1 つの主役は、ファノの不等式です。推定が正しい確率が高いなら、推定の元になった情報のもとで、残る不確かさは小さいはずです。ファノの不等式は、これを逆向きにして、残る不確かさが大きいとき、推定の誤り確率が、ある値より小さくならないことを、定量的に述べます。この 2 つは、第 3 章の通信路符号化定理の逆定理、第 6 章の統計的推定の下界の、どちらにも使われます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">条件付き相互情報量とマルコフ連鎖</h2>

            <p className="leading-relaxed">3 つの確率変数 <InlineMath math="X, Y, Z" /> を考えます。<InlineMath math="Z" /> の値がわかっている状況で、<InlineMath math="X" /> と <InlineMath math="Y" /> の間にどれだけ情報が残るかを測るのが、条件付き相互情報量です。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (条件付き相互情報量)">
                <p>有限集合に値をとる確率変数 <InlineMath math="X, Y, Z" /> に対して、</p>
                <BlockMath math="I(X; Y \mid Z) = H(X \mid Z) - H(X \mid Y, Z)" />
                <p>を、<InlineMath math="Z" /> を与えたときの <InlineMath math="X" /> と <InlineMath math="Y" /> の<b>条件付き相互情報量（conditional mutual information）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (条件付けで増える場合と減る場合)">
                <p>(1) <InlineMath math="X, Y" /> を独立な公平な 2 値とし、<InlineMath math="Z = X \oplus Y" />（排他的論理和）とする。<InlineMath math="I(X; Y) = 0" /> だが、<InlineMath math="Z" /> を与えると <InlineMath math="Y = X \oplus Z" /> が確定するので、<InlineMath math="H(X \mid Z) = 1" />、<InlineMath math="H(X \mid Y, Z) = 0" /> となり、<InlineMath math="I(X; Y \mid Z) = 1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="X = Y = Z" /> を公平な 2 値とする。<InlineMath math="I(X; Y) = 1" /> だが、<InlineMath math="Z" /> を与えると <InlineMath math="X" /> も <InlineMath math="Y" /> も確定するので、<InlineMath math="I(X; Y \mid Z) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">条件付き相互情報量の定義を、<InlineMath math="Z = z" /> を与えたときの条件付き分布に対する相互情報量の平均、<InlineMath math="\displaystyle I(X; Y \mid Z) = \sum_z p(z) I(X; Y \mid Z = z)" /> と読むこともできます。Proposition 1.2-2 を各 <InlineMath math="z" /> に使えば、<InlineMath math="I(X; Y \mid Z) \ge 0" /> であり、等号は、<InlineMath math="Z" /> を与えたとき <InlineMath math="X" /> と <InlineMath math="Y" /> が独立であるときに限ります。また、同じ命題から <InlineMath math="I(X; Y \mid Z) = I(Y; X \mid Z)" /> と、<InlineMath math="X" /> と <InlineMath math="Y" /> について対称であることもわかります。Example 1.3-1 (1) のように、条件付けで相互情報量が増えることもあるので、注意が必要です。</p>

            <p className="leading-relaxed">この量を使うと、相互情報量にも、エントロピーと同じ連鎖律が成り立ちます。「<InlineMath math="Y" /> についての情報を、<InlineMath math="X_1" /> から得た分と、<InlineMath math="X_1" /> を知った上で <InlineMath math="X_2" /> から得た分に分ける」という式です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (相互情報量の連鎖律)">
                <p>確率変数 <InlineMath math="X_1, X_2, Y" /> について、次が成り立つ。</p>
                <BlockMath math="I(X_1, X_2; Y) = I(X_1; Y) + I(X_2; Y \mid X_1)" />
                <p>一般に、確率変数 <InlineMath math="X_1, \ldots, X_n, Y" /> について、次が成り立つ。</p>
                <BlockMath math="I(X_1, \ldots, X_n; Y) = \sum_{i=1}^n I(X_i; Y \mid X_1, \ldots, X_{i-1})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.2-2 より <InlineMath math="I(X_1, X_2; Y) = H(X_1, X_2) - H(X_1, X_2 \mid Y)" /> である。Theorem 1.1-1 を、同時分布と、<InlineMath math="Y = y" /> を与えたときの条件付き分布（それを <InlineMath math="y" /> で平均する）に使うと、次の 2 つの分解を得る。</p>
                <BlockMath math="\begin{aligned} H(X_1, X_2) &= H(X_1) + H(X_2 \mid X_1), \\ H(X_1, X_2 \mid Y) &= H(X_1 \mid Y) + H(X_2 \mid X_1, Y) \end{aligned}" />
                <p>差をとって、整理する。</p>
                <BlockMath math="\begin{aligned} I(X_1, X_2; Y) &= \left[ H(X_1) - H(X_1 \mid Y) \right] \\ &\quad + \left[ H(X_2 \mid X_1) - H(X_2 \mid X_1, Y) \right] \\ &= I(X_1; Y) + I(X_2; Y \mid X_1) \end{aligned}" />
                <p>最後の等号は、定義による。一般の場合は、<InlineMath math="n" /> についての帰納法で、<InlineMath math="(X_1, \ldots, X_{n-1})" /> を 1 つの確率変数とみなして、前半を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">連鎖律を、排他的論理和の例で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-2 (排他的論理和での連鎖律)">
                <p><InlineMath math="X_1, X_2" /> を独立な公平な 2 値とし、<InlineMath math="Y = X_1 \oplus X_2" /> とする。<InlineMath math="Y" /> は公平な 2 値で、<InlineMath math="(X_1, X_2)" /> から確定するので、<InlineMath math="I(X_1, X_2; Y) = H(Y) - 0 = 1" /> である。右辺を計算する。<InlineMath math="Y" /> と <InlineMath math="X_1" /> は独立なので <InlineMath math="I(X_1; Y) = 0" />、<InlineMath math="X_1" /> を与えると <InlineMath math="Y" /> は <InlineMath math="X_2" /> で決まるので、<InlineMath math="I(X_2; Y \mid X_1) = H(Y \mid X_1) - H(Y \mid X_1, X_2) = 1 - 0 = 1" /> である。確かに <InlineMath math="0 + 1 = 1" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、処理の連なりを表すために、マルコフ連鎖を定めます。<InlineMath math="X" /> から <InlineMath math="Y" /> が生じ、<InlineMath math="Y" /> から <InlineMath math="Z" /> が生じるが、<InlineMath math="Z" /> は、<InlineMath math="Y" /> を通してしか <InlineMath math="X" /> に依存しない、という状況です。送信した信号が雑音のある通信路を通り、さらに復号の処理を受ける流れが、まさにこの形です。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (マルコフ連鎖)">
                <p>有限集合に値をとる確率変数 <InlineMath math="X, Y, Z" /> が、すべての <InlineMath math="x, y, z" /> について、</p>
                <BlockMath math="p(x, y, z) = p(x)\, p(y \mid x)\, p(z \mid y)" />
                <p>を満たすとき、<InlineMath math="X, Y, Z" /> は<b>マルコフ連鎖（Markov chain）</b>をなすといい、<InlineMath math="X \to Y \to Z" /> と書く。これは、<InlineMath math="Y" /> を与えたとき、<InlineMath math="X" /> と <InlineMath math="Z" /> が条件付き独立であること、すなわち <InlineMath math="p(x, z \mid y) = p(x \mid y)\, p(z \mid y)" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (雑音が 2 回加わる場合)">
                <p><InlineMath math="X" /> を公平な 2 値とし、<InlineMath math="N, N'" /> を、<InlineMath math="X" /> と互いに独立で、どちらも確率 <InlineMath math="0.1" /> で 1 になる 2 値とする。<InlineMath math="Y = X \oplus N" />、<InlineMath math="Z = Y \oplus N'" /> とおく。<InlineMath math="Z" /> の生成に使う <InlineMath math="N'" /> は、<InlineMath math="(X, Y)" /> と独立なので、<InlineMath math="p(z \mid x, y) = p(z \mid y)" /> となり、<InlineMath math="X \to Y \to Z" /> はマルコフ連鎖である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">データ処理不等式</h2>

            <p className="leading-relaxed">マルコフ連鎖 <InlineMath math="X \to Y \to Z" /> では、<InlineMath math="Z" /> は <InlineMath math="Y" /> を加工した結果にすぎません。したがって、<InlineMath math="Z" /> から得られる <InlineMath math="X" /> の情報は、<InlineMath math="Y" /> から得られる情報を超えられないはずです。これを、相互情報量の不等式で表します。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (データ処理不等式)">
                <p><InlineMath math="X \to Y \to Z" /> がマルコフ連鎖ならば、次が成り立つ。</p>
                <BlockMath math="I(X; Z) \le I(X; Y)" />
                <p>同様に、<InlineMath math="I(X; Z) \le I(Y; Z)" /> も成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I(X; Y, Z)" /> に、Theorem 1.3-1 を 2 通りの順で使う。<InlineMath math="Z" /> を先に分けると、</p>
                <BlockMath math="I(X; Y, Z) = I(X; Z) + I(X; Y \mid Z)" />
                <p>であり、<InlineMath math="Y" /> を先に分けると、次のようになる。</p>
                <BlockMath math="I(X; Y, Z) = I(X; Y) + I(X; Z \mid Y)" />
                <p>マルコフ連鎖の仮定から、<InlineMath math="Y = y" /> を与えると <InlineMath math="X" /> と <InlineMath math="Z" /> は独立なので、各 <InlineMath math="y" /> で <InlineMath math="I(X; Z \mid Y = y) = 0" />、よって <InlineMath math="I(X; Z \mid Y) = 0" /> である。したがって次を得る。</p>
                <BlockMath math="I(X; Z) + I(X; Y \mid Z) = I(X; Y)" />
                <p><InlineMath math="I(X; Y \mid Z) \ge 0" /> なので、<InlineMath math="I(X; Z) \le I(X; Y)" /> である。後半は、<InlineMath math="Z \to Y \to X" /> もマルコフ連鎖であることから、同じ議論でわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">雑音が重なると情報が減ることを、例で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-4 (雑音が 2 回加わると情報が減る)">
                <p>Example 1.3-3 の <InlineMath math="X, Y, Z" /> について、<InlineMath math="Y" /> は公平な 2 値で、<InlineMath math="H(Y \mid X) = h(0.1)" /> なので、次のとおりである。</p>
                <BlockMath math="I(X; Y) = 1 - h(0.1) \approx 0.531" />
                <p><InlineMath math="Z = X \oplus (N \oplus N')" /> であり、<InlineMath math="N \oplus N'" /> は、確率 <InlineMath math="0.1 \cdot 0.9 + 0.9 \cdot 0.1 = 0.18" /> で 1 になる、<InlineMath math="X" /> と独立な 2 値である。よって次を得る。</p>
                <BlockMath math="I(X; Z) = 1 - h(0.18) \approx 0.320" />
                <p>確かに <InlineMath math="I(X; Z) \le I(X; Y)" /> であり、2 回目の雑音で、約 0.211 ビットの情報が失われている。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>Example 1.3-3 のマルコフ連鎖 <InlineMath math="X \to Y \to Z" /> と、その相互情報量（<InlineMath math="I(X; Y) \approx 0.531" />、<InlineMath math="I(X; Z) \approx 0.320" />）。</>}>
                <Fig1_3_1 />
            </Figure>

            <p className="leading-relaxed">処理の途中で何を行っても、情報は増えません。特に、<InlineMath math="Y" /> に関数 <InlineMath math="g" /> を施した <InlineMath math="g(Y)" /> は、<InlineMath math="Y" /> から確定するので、<InlineMath math="X \to Y \to g(Y)" /> はマルコフ連鎖になります。これが、復号器が何をしても情報は増やせない、ということの数学的な表現です。</p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (関数による情報の減少)">
                <p>任意の写像 <InlineMath math="g" /> について、次が成り立つ。</p>
                <BlockMath math="I(X; g(Y)) \le I(X; Y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(Y)" /> は <InlineMath math="Y" /> から確定するので、<InlineMath math="p(z \mid x, y) = p(z \mid y)" /> がすべての <InlineMath math="z = g(y)" /> で成り立ち、<InlineMath math="X \to Y \to g(Y)" /> はマルコフ連鎖である。Theorem 1.3-2 より、求める不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ファノの不等式</h2>

            <p className="leading-relaxed"><InlineMath math="X" /> を、観測 <InlineMath math="Y" /> から推定します。推定値を <InlineMath math="\hat{X} = g(Y)" /> とし、誤り確率を <InlineMath math="P_e = P(\hat{X} \ne X)" /> とします。<InlineMath math="Y" /> を知ってもなお <InlineMath math="X" /> が不確かなら、<InlineMath math="P_e" /> が 0 に近いはずはありません。ファノの不等式は、この関係を、条件付きエントロピーと誤り確率の間の不等式として、定量的に述べます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-3 (ファノの不等式)">
                <p><InlineMath math="X" /> を有限集合 <InlineMath math="\mathcal{X}" /> に値をとる確率変数、<InlineMath math="X \to Y \to \hat{X}" /> をマルコフ連鎖とし、<InlineMath math="\hat{X}" /> も <InlineMath math="\mathcal{X}" /> に値をとるとする。<InlineMath math="P_e = P(\hat{X} \ne X)" /> とおくと、次が成り立つ。</p>
                <BlockMath math="H(X \mid Y) \le H(X \mid \hat{X}) \le h(P_e) + P_e \log (|\mathcal{X}| - 1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1 つ目の不等号は、Theorem 1.3-2 から <InlineMath math="I(X; \hat{X}) \le I(X; Y)" /> なので、<InlineMath math="H(X) - H(X \mid \hat{X}) \le H(X) - H(X \mid Y)" /> となることによる。</p>
                <p className="mt-2">2 つ目の不等号を示す。誤りの指示変数 <InlineMath math="E = 1" />（<InlineMath math="\hat{X} \ne X" /> のとき）、<InlineMath math="E = 0" />（そうでないとき）を定める。<InlineMath math="E" /> は <InlineMath math="(X, \hat{X})" /> から確定するので、<InlineMath math="H(E, X \mid \hat{X}) = H(X \mid \hat{X}) + H(E \mid X, \hat{X}) = H(X \mid \hat{X})" /> である。一方、連鎖律で順序を変えると、次のようになる。</p>
                <BlockMath math="\begin{aligned} H(E, X \mid \hat{X}) &= H(E \mid \hat{X}) + H(X \mid E, \hat{X}) \\ &\le H(E) + H(X \mid E, \hat{X}) \end{aligned}" />
                <p>ここで <InlineMath math="H(E) = h(P_e)" /> である。<InlineMath math="E = 0" /> のとき <InlineMath math="X = \hat{X}" /> が確定し、<InlineMath math="H(X \mid E = 0, \hat{X}) = 0" /> である。<InlineMath math="E = 1" /> のとき、<InlineMath math="X" /> は <InlineMath math="\hat{X}" /> 以外の高々 <InlineMath math="|\mathcal{X}| - 1" /> 個の値をとるので、Proposition 1.1-1 より <InlineMath math="H(X \mid E = 1, \hat{X}) \le \log (|\mathcal{X}| - 1)" /> である。したがって、次を得る。</p>
                <BlockMath math="H(X \mid E, \hat{X}) \le P_e \log (|\mathcal{X}| - 1)" />
                <p>以上をまとめると、2 つ目の不等号が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">ファノの不等式の使い方を、8 値の推定の例で見ます。</p>

            <ContentBox type="example" title="Example 1.3-5 (8 値の推定の誤り確率の下界)">
                <p><InlineMath math="|\mathcal{X}| = 8" /> で、観測を知ったあとの条件付きエントロピーが <InlineMath math="H(X \mid Y) = 1.5" /> ビットだとする。Theorem 1.3-3 から、次が成り立つ。</p>
                <BlockMath math="1.5 \le h(P_e) + P_e \log 7" />
                <p>右辺は <InlineMath math="0 \le P_e \le 7/8" /> で単調に増加し、<InlineMath math="P_e = 0.2" /> で約 1.28、<InlineMath math="P_e = 0.25" /> で約 1.51 となる。したがって、誤り確率は <InlineMath math="P_e \ge 0.247" /> であり、どんな推定法でも、約 4 回に 1 回は誤る。</p>
            </ContentBox>

            <p className="leading-relaxed">ファノの不等式の右辺は、<InlineMath math="P_e" /> を含む複雑な式ですが、<InlineMath math="h(P_e) \le 1" /> と <InlineMath math="\log (|\mathcal{X}| - 1) < \log |\mathcal{X}|" /> を使うと、<InlineMath math="P_e" /> について簡単に解けます。第 3 章以降で実際に使うのは、この形です。</p>

            <ContentBox type="corollary" title="Corollary 1.3-2 (ファノの不等式の簡易形)">
                <p>Theorem 1.3-3 の仮定のもとで、次が成り立つ。</p>
                <BlockMath math="P_e \ge \frac{H(X \mid Y) - 1}{\log |\mathcal{X}|}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.3-3 で <InlineMath math="h(P_e) \le 1" />、<InlineMath math="\log (|\mathcal{X}| - 1) \le \log |\mathcal{X}|" /> を使うと、<InlineMath math="H(X \mid Y) \le 1 + P_e \log |\mathcal{X}|" /> を得る。これを <InlineMath math="P_e" /> について解けばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 1.3-5 の条件では、この簡易形は <InlineMath math="P_e \ge (1.5 - 1)/3 \approx 0.167" /> を与え、元の不等式から得られる <InlineMath math="0.247" /> より弱くなります。ただし、どのような値でも、簡単な式で書けることが、この形の利点です。</p>

            <ContentBox type="remark" title="ファノの不等式の使われ方">
                <p>ファノの不等式は、「推定が成功するためには、観測が十分な情報をもつ必要がある」ことを、数式で述べたものです。§3.3 では、符号の率が通信路容量を超えると、復号の誤りが避けられないことの証明に、Corollary 1.3-2 の形で使います。§6.3 では、ある母数の候補の中から 1 つを当てる問題の下界を、同じ不等式から導きます。どちらの場合も、Theorem 1.3-2 のデータ処理不等式で、「観測から得られる情報」を上から押さえることが、組になっています。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、確率変数が離散ではなく、連続の値をとる場合の、エントロピーの対応物を調べます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>条件付き相互情報量は 0 以上で、連鎖律 <InlineMath math="I(X_1, X_2; Y) = I(X_1; Y) + I(X_2; Y \mid X_1)" /> が成り立つ（Definition 1.3-1、Theorem 1.3-1）。</li>
                    <li>マルコフ連鎖 <InlineMath math="X \to Y \to Z" /> では、<InlineMath math="I(X; Z) \le I(X; Y)" /> である（データ処理不等式、Theorem 1.3-2）。</li>
                    <li>推定の誤り確率は <InlineMath math="H(X \mid Y) \le h(P_e) + P_e \log (|\mathcal{X}| - 1)" /> を満たす（ファノの不等式、Theorem 1.3-3）。</li>
                    <li>簡易形 <InlineMath math="P_e \ge (H(X \mid Y) - 1)/\log |\mathcal{X}|" /> が、通信路の逆定理で使われる（Corollary 1.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
