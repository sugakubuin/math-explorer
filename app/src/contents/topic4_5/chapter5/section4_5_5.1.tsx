import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function ConjugateAndFenchelYoung() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">凸関数を「点と値」で記述する代わりに、「傾きと切片」で記述することができます。この変換が共役で、解析力学のルジャンドル変換を凸関数に広げたものです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">傾きごとに、関数を下から支える直線をできるだけ高く引くことを考えます。その直線の切片を傾きの関数として記録したものが、共役です。関数を、支える直線の全体で表し直す操作だと言えます。</p>
            <p className="leading-relaxed">2次関数は、共役が自分自身になる特別な例です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">共役関数の定義</h2>
            <p className="leading-relaxed">傾き <InlineMath math="y" /> の1次関数 <InlineMath math="\langle y, x\rangle - \beta" /> が <InlineMath math="f" /> の下にある条件は、<InlineMath math="\displaystyle \beta \ge \sup_x(\langle y, x\rangle - f(x))" /> です。この最小の <InlineMath math="\beta" /> を <InlineMath math="y" /> の関数とみます。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (共役関数)">
                <p><InlineMath math="f : \mathbb{R}^n \to [-\infty, +\infty]" /> に対し</p>
                <BlockMath math="f^*(y) = \sup_{x}\bigl(\langle y, x\rangle - f(x)\bigr)" />
                <p>を <InlineMath math="f" /> の<b>共役関数（conjugate function）</b>という。フェンシェル共役、ルジャンドル＝フェンシェル変換ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (2次関数は自己共役)">
                <p><InlineMath math="f(x) = x^2/2" /> では、<InlineMath math="yx - x^2/2" /> は <InlineMath math="x = y" /> で最大になり、<InlineMath math="f^*(y) = y^2/2" /> である。アフィン関数 <InlineMath math="f(x) = ax + b" /> では、<InlineMath math="y = a" /> のとき <InlineMath math="f^*(a) = -b" />、それ以外では <InlineMath math="+\infty" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>共役関数の幾何的な意味。</>}>
                <Fig5_1_1 />
            </Figure>
            <p className="leading-relaxed">幾何的には、<InlineMath math="-f^*(y)" /> は、傾き <InlineMath math="y" /> の支持直線の縦軸の切片です。共役には次の基本性質があります。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (共役の基本性質)">
                <p>(1) <InlineMath math="f^*" /> は下半連続な凸関数である。</p>
                <p>(2) <InlineMath math="f \le g" /> ならば <InlineMath math="f^* \ge g^*" /> である。</p>
                <p>(3) <InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" /> ならば <InlineMath math="f^* \in \Gamma_0(\mathbb{R}^n)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f^*" /> は、<InlineMath math="y" /> のアフィン関数の族の上限なので、Proposition 3.2-1 を使う（<InlineMath math="f \equiv +\infty" /> のときは <InlineMath math="f^* \equiv -\infty" /> である）。</p>
                <p>(2) 上限をとる式が小さくなる。</p>
                <p>(3) <InlineMath math="x_0 \in \mathrm{dom}\,f" /> があるので、<InlineMath math="f^*" /> は <InlineMath math="-\infty" /> をとらない。Theorem 3.3-1 より <InlineMath math="f \ge \langle a, \cdot\rangle + \beta" /> となる <InlineMath math="a" /> があり、<InlineMath math="f^*(a) \le -\beta < \infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">共役は、与えられた関数が凸でなくても定義でき、結果はつねに凸で下半連続になります。1次関数の上限という形をしているからです。この性質が、主問題の形によらず、双対問題が凸な問題になる理由です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤング＝フェンシェルの不等式</h2>
            <p className="leading-relaxed">定義から直ちに、次の不等式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (ヤング＝フェンシェルの不等式)">
                <p><InlineMath math="f" /> を真の関数とする。すべての <InlineMath math="x, y" /> で次が成り立つ。</p>
                <BlockMath math="f(x) + f^*(y) \ge \langle x, y\rangle" />
                <p><InlineMath math="f" /> が真凸ならば、等号は <InlineMath math="y \in \partial f(x)" /> のとき、かつそのときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>不等式は <InlineMath math="f^*(y) \ge \langle y, x\rangle - f(x)" /> の移項である。等号は、<InlineMath math="z \mapsto \langle y, z\rangle - f(z)" /> が <InlineMath math="z = x" /> で上限に達すること、すなわち</p>
                <BlockMath math="\langle y, z\rangle - f(z) \le \langle y, x\rangle - f(x)" />
                <p>がすべての <InlineMath math="z" /> で成り立つことである。これは <InlineMath math="y \in \partial f(x)" /> の定義である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">べき関数に適用すると、よく知られた不等式が現れます。</p>

            <ContentBox type="example" title="Example 5.1-2 (ヤングの不等式)">
                <p><InlineMath math="1 < p < \infty" />、<InlineMath math="1/p + 1/q = 1" /> とし、<InlineMath math="f(x) = |x|^p/p" /> とする。<InlineMath math="yx - |x|^p/p" /> の最大値を微分で求めると <InlineMath math="f^*(y) = |y|^q/q" /> である。したがって</p>
                <BlockMath math="xy \le \frac{|x|^p}{p} + \frac{|y|^q}{q}" />
                <p>となり、ヘルダーの不等式の証明に使うヤングの不等式が得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ヤング＝フェンシェルの不等式は、内積を2つの関数の和で上から抑えます。解析学で使う多くの不等式は、適切な関数を選んでこの形にすると得られます。</p>
            <p className="leading-relaxed">等号が成り立つ組が特に重要になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">劣微分との対応</h2>
            <p className="leading-relaxed">等号条件を書き換えると、劣微分と共役の関係が見えます。</p>

            <ContentBox type="corollary" title="Corollary 5.1-1 (劣微分の片側の対応)">
                <p>真凸関数 <InlineMath math="f" /> に対し、<InlineMath math="y \in \partial f(x)" /> ならば <InlineMath math="x \in \partial f^*(y)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y \in \partial f(x)" /> ならば <InlineMath math="f^*(y) = \langle x, y\rangle - f(x)" /> である。任意の <InlineMath math="w" /> で <InlineMath math="f^*(w) \ge \langle w, x\rangle - f(x)" /> なので</p>
                <BlockMath math="f^*(w) \ge f^*(y) + \langle x, w - y\rangle" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆向きも成り立つには <InlineMath math="f" /> の閉性が必要で、Theorem 5.4-2 で示します。</p>

            <ContentBox type="remark" title="ルジャンドル変換と物理">
                <p>解析力学では、ラグランジアン <InlineMath math="L(v)" /> の共役がハミルトニアン <InlineMath math="H(p)" /> です。熱力学でも、内部エネルギーから自由エネルギーへの移行はこの変換です。変数を「量」から「その変化率」に取り替える操作だと理解できます。</p>
            </ContentBox>
            <p className="leading-relaxed">共役の定義と基本の不等式が準備できました。次節では、よく使う関数の共役を計算し、計算規則をまとめて、一覧として使えるようにします。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>共役 <InlineMath math="f^*" /> は、傾き <InlineMath math="y" /> ごとの最良の下界の切片を記録する（Definition 5.1-1）。</li>
                    <li>共役はつねに下半連続な凸関数である（Proposition 5.1-1）。</li>
                    <li>ヤング＝フェンシェルの不等式の等号は <InlineMath math="y \in \partial f(x)" /> で成り立つ（Theorem 5.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
