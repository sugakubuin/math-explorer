import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConjugateExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">双対問題を作るには、共役を具体的に計算する必要があります。基本の関数の共役と、計算規則をまとめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">共役を定義から求めるときは、内積と関数の差を最大化します。<InlineMath math="f" /> が微分可能な凸関数ならば、導関数が傾きに等しい点を探せばよいことになります。解がない傾きでは、値が無限大になることもあります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">2次関数と指数関数</h2>

            <ContentBox type="example" title="Example 5.2-1 (正定値2次関数)">
                <p><InlineMath math="A" /> を正定値対称行列とし、<InlineMath math="f(x) = \langle Ax, x\rangle/2" /> とする。<InlineMath math="\langle y, x\rangle - f(x)" /> は凹な2次関数で、勾配 <InlineMath math="y - Ax = 0" /> より <InlineMath math="x = A^{-1}y" /> で最大になる。よって</p>
                <BlockMath math="f^*(y) = \frac12\langle A^{-1}y, y\rangle" />
                <p>である。行列が逆行列に置き換わる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (指数関数)">
                <p><InlineMath math="f(x) = e^x" /> とする。<InlineMath math="y > 0" /> では <InlineMath math="x = \log y" /> で最大になり <InlineMath math="f^*(y) = y\log y - y" /> である。<InlineMath math="y = 0" /> では上限は <InlineMath math="0" />、<InlineMath math="y < 0" /> では <InlineMath math="x \to -\infty" /> で <InlineMath math="+\infty" /> になる。<InlineMath math="0\log 0 = 0" /> と約束すれば、<InlineMath math="[0,\infty)" /> で <InlineMath math="f^*(y) = y\log y - y" /> と書ける。ここにエントロピーが現れる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">指数関数の例では、共役の定義域が非負の実数に限られ、対数を含む式になりました。この形は、情報理論のエントロピーに現れるものと同じです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">指示関数とノルム</h2>
            <p className="leading-relaxed">Proposition 3.4-3 より <InlineMath math="\delta_C^* = \sigma_C" /> です。とくに錐 <InlineMath math="K" /> では、次の対称な関係になります。</p>

            <ContentBox type="example" title="Example 5.2-3 (錐の指示関数)">
                <p>錐 <InlineMath math="K" /> では、<InlineMath math="\displaystyle \sup_{x \in K}\langle y, x\rangle" /> は <InlineMath math="y \in K^\circ" /> のとき <InlineMath math="0" />、そうでなければ <InlineMath math="+\infty" /> である。よって</p>
                <BlockMath math="\delta_K^* = \delta_{K^\circ}" />
                <p>となる。部分空間の指示関数の共役は、直交補空間の指示関数である。</p>
            </ContentBox>
            <p className="leading-relaxed">ノルムの共役を述べるために、次の概念を使います。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (双対ノルム)">
                <p><InlineMath math="\mathbb{R}^n" /> のノルム <InlineMath math="\nu" /> に対し</p>
                <BlockMath math="\nu^*(y) = \max_{\nu(x)\le 1}\langle y, x\rangle" />
                <p>を<b>双対ノルム（dual norm）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-4 (1ノルムと最大値ノルム)">
                <p><InlineMath math="\nu = \|\cdot\|_1" /> の単位球の端点は <InlineMath math="\pm e_i" /> なので、<InlineMath math="\displaystyle \nu^*(y) = \max_i|y_i| = \|y\|_\infty" /> である。逆に <InlineMath math="\|\cdot\|_\infty" /> の双対は <InlineMath math="\|\cdot\|_1" />、ユークリッドノルムの双対は自分自身である。</p>
            </ContentBox>
            <p className="leading-relaxed">定義から <InlineMath math="\langle y, x\rangle \le \nu^*(y)\nu(x)" /> が成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (ノルムの共役)">
                <p>ノルム <InlineMath math="\nu" /> の共役は、双対ノルムの単位球 <InlineMath math="B^* = \{y \mid \nu^*(y) \le 1\}" /> の指示関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\nu^*(y) \le 1" /> ならば <InlineMath math="\langle y, x\rangle - \nu(x) \le 0" /> で、<InlineMath math="x = 0" /> で <InlineMath math="0" /> になる。<InlineMath math="\nu^*(y) > 1" /> ならば <InlineMath math="\langle y, x\rangle > \nu(x) = 1" /> となる <InlineMath math="x" /> があり、<InlineMath math="tx" />（<InlineMath math="t \to \infty" />）で上限は <InlineMath math="+\infty" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ノルムの共役が指示関数になるのは、ノルムが正の斉次性をもつためです。内積がノルムを上回る向きがあれば、何倍にも伸ばすことで差はいくらでも大きくなります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">計算規則</h2>
            <p className="leading-relaxed">平行移動や定数倍の効果は、定義の中で変数を取り替えれば求まります。</p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (共役の計算規則)">
                <p><InlineMath math="f" /> を真の関数、<InlineMath math="\alpha > 0" /> とする。</p>
                <p>(1) <InlineMath math="g(x) = f(x) + c" /> ならば <InlineMath math="g^* = f^* - c" /> である。</p>
                <p>(2) <InlineMath math="g(x) = f(x - a)" /> ならば <InlineMath math="g^*(y) = f^*(y) + \langle y, a\rangle" /> である。</p>
                <p>(3) <InlineMath math="g = \alpha f" /> ならば <InlineMath math="g^*(y) = \alpha f^*(y/\alpha)" /> である。</p>
                <p>(4) <InlineMath math="g(x, z) = f_1(x) + f_2(z)" /> ならば <InlineMath math="g^*(y, w) = f_1^*(y) + f_2^*(w)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 定義式から定数を出す。</p>
                <p>(2) <InlineMath math="x = a + u" /> とおくと、<InlineMath math="\langle y, x\rangle - g(x) = \langle y, a\rangle + \langle y, u\rangle - f(u)" /> である。</p>
                <p>(3) <InlineMath math="\langle y, x\rangle - \alpha f(x) = \alpha(\langle y/\alpha, x\rangle - f(x))" /> である。</p>
                <p>(4) 変数が分離しているので、上限も分かれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">計算規則を使うときは、操作の順序に注意してください。平行移動は共役の側では1次関数の加算になり、定数倍は傾きの尺度の変更になります。このように、点の側の操作が傾きの側の別の操作に対応することを意識すると、公式を間違えにくくなります。</p>

            <p className="leading-relaxed">平行移動の規則を使った例です。</p>

            <ContentBox type="example" title="Example 5.2-5 (中心をずらした2次関数)">
                <p><InlineMath math="g(x) = \|x - b\|^2/2" /> は、<InlineMath math="\|x\|^2/2" /> の平行移動なので、(2) より</p>
                <BlockMath math="g^*(y) = \frac12\|y\|^2 + \langle y, b\rangle" />
                <p>である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="共役の表は双対問題の辞書">
                <p>Chapter 6 の双対問題は、目的関数の各部分を共役に置き換えて作ります。したがって、共役の表をもっていれば、双対問題は機械的に書き下せます。共役が計算しにくい関数は、より簡単な関数の合成に分解するのが定石です。</p>
            </ContentBox>
            <p className="leading-relaxed">基本の関数の共役と計算規則を組み合わせると、多くの目的関数の共役が得られます。次節では、共役を2回とったときに何が起こるかを調べます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正定値2次形式の共役は、逆行列の2次形式である（Example 5.2-1）。</li>
                    <li>錐の指示関数の共役は、極錐の指示関数である（Example 5.2-3）。</li>
                    <li>ノルムの共役は、双対ノルムの単位球の指示関数である（Proposition 5.2-1）。</li>
                    <li>平行移動、定数倍、変数分離には計算規則がある（Proposition 5.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
