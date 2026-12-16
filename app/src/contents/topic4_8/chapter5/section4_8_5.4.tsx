import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function UniversalUnfolding() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">余次元が高い分岐点では、パラメータを少し動かすと、元の系の周りに多くの異なる型の系が現れます。その全体を、最小限のパラメータで過不足なく記述する族が、普遍開折です。本節では、開折と普遍開折を定義し、1次元の系の分岐で、普遍開折を決定し、カスプ分岐に応用します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">開折と普遍開折</h2>
            <p className="leading-relaxed">1次元の系 <InlineMath math="\dot x = f(x)" /> を、パラメータ <InlineMath math="\mu\in\mathbb{R}^m" /> によって変形した族を考えます。パラメータを少し動かしたときに、平衡点の個数や安定性がどう変わるかを、まとめて調べるのが目的です。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (開折)">
                <p>系 <InlineMath math="\dot x = f(x)" /> の<b>開折（unfolding）</b>とは、<InlineMath math="F(x,0) = f(x)" /> を満たす族 <InlineMath math="\dot x = F(x,\mu)" /> のことである。2つの開折 <InlineMath math="F(x,\mu)" /> と <InlineMath math="G(x,\lambda)" /> について、<InlineMath math="F" /> が <InlineMath math="G" /> から<b>誘導される</b>とは、パラメータの変換 <InlineMath math="\lambda = \phi(\mu)" />（<InlineMath math="\phi(0) = 0" />）と、<InlineMath math="\mu" /> に連続に依存する、位相同値を与える同相写像 <InlineMath math="h_\mu" /> があって、各 <InlineMath math="\mu" /> で <InlineMath math="F(\cdot,\mu)" /> と <InlineMath math="G(\cdot,\phi(\mu))" /> が、位相同値であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (x^2 の開折)">
                <p><InlineMath math="f(x) = x^2" /> の開折 <InlineMath math="G(x,\lambda) = x^2+\lambda" />（1パラメータ）を考える。族 <InlineMath math="F(x,\mu) = x^2+\mu_1+\mu_2x" />（2パラメータ）は、平方完成 <InlineMath math="F = (x+\mu_2/2)^2+\mu_1-\mu_2^2/4" /> により、<InlineMath math="x\mapsto x+\mu_2/2" /> の平行移動と、<InlineMath math="\lambda = \mu_1-\mu_2^2/4" /> のパラメータ変換で、<InlineMath math="G" /> から誘導される。</p>
            </ContentBox>
            <p className="leading-relaxed">開折のうち、他のすべての開折を誘導できるものが、普遍開折です。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (普遍開折)">
                <p>系 <InlineMath math="f" /> の開折 <InlineMath math="G(x,\lambda)" /> が<b>普遍開折（universal unfolding）</b>であるとは、<InlineMath math="f" /> の任意の開折が <InlineMath math="G" /> から誘導されることをいう。パラメータの個数が最小である普遍開折を<b>最小普遍開折</b>といい、そのパラメータの個数が、<InlineMath math="f" /> の<b>余次元</b>である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (x^3 の開折)">
                <p><InlineMath math="f(x) = x^3" /> の開折 <InlineMath math="G(x,\lambda) = x^3+\lambda" /> は、普遍でない。<InlineMath math="x^3+\lambda" /> は、すべての <InlineMath math="\lambda" /> で実根をただ1つしかもたないが、開折 <InlineMath math="F(x,\mu) = x^3-\mu x" /> は、<InlineMath math="\mu>0" /> で3つの実根 <InlineMath math="0,\pm\sqrt\mu" /> をもつので、<InlineMath math="G" /> から誘導されない。Theorem 5.4-1 で、<InlineMath math="x^3+\lambda_1x+\lambda_0" /> が普遍開折であることを示す。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1次元の普遍開折</h2>
            <p className="leading-relaxed"><InlineMath math="f(x) = x^k" /> の普遍開折は、次の多項式の族です。パラメータは、<InlineMath math="x^{k-1}" /> の項を除いた、次数の低い項の係数です。<InlineMath math="x^{k-1}" /> の項は、<InlineMath math="x" /> を平行移動すれば消せるので、含める必要がありません。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (x^k の普遍開折)">
                <p><InlineMath math="k\ge2" /> とする。<InlineMath math="f(x) = x^k" /> の開折として、次の <InlineMath math="(k-1)" /> パラメータ族が普遍開折をなし、最小である。</p>
                <BlockMath math="G(x,\lambda) = x^k+\lambda_{k-2}x^{k-2}+\cdots+\lambda_1x+\lambda_0" />
                <p>特に、<InlineMath math="f(x) = x^k" /> の余次元は <InlineMath math="k-1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>十分性: <InlineMath math="F(x,\mu)" /> を <InlineMath math="F(x,0) = x^k" /> の開折とする。ワイエルシュトラスの準備定理（滑らかな場合はマルグランジュの準備定理）により、原点の近傍で、<InlineMath math="F(x,\mu) = u(x,\mu)\bigl(x^k+a_{k-1}(\mu)x^{k-1}+\cdots+a_0(\mu)\bigr)" /> と書ける（<InlineMath math="u>0" />、<InlineMath math="a_i(0) = 0" />）。<InlineMath math="u>0" /> による掛け算は、軌道の向きと平衡点を変えないので、位相同値を与える。<InlineMath math="x\mapsto x-a_{k-1}(\mu)/k" /> の平行移動で、<InlineMath math="x^{k-1}" /> の係数を消すと、<InlineMath math="G(x,\lambda(\mu))" /> の形になる。</p>
                <p>最小性: <InlineMath math="x^k" /> の近くの多項式 <InlineMath math="G(\cdot,\lambda)" /> の根の重複度の型は、<InlineMath math="\lambda" /> の空間の中で、重複度 <InlineMath math="k" /> の根をもつ点 <InlineMath math="\lambda = 0" /> から、重複度が <InlineMath math="k-1,\ k-2,\ \ldots" /> と下がる順に、余次元 <InlineMath math="k-1,\ k-2,\ \ldots,\ 1" /> の層をなす。パラメータの個数が <InlineMath math="k-2" /> 以下の族は、余次元 <InlineMath math="k-1" /> の点 <InlineMath math="\lambda = 0" /> を、一般的な位置で通る方法をもたない。したがって、この層の構造を誘導できず、普遍開折になれない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="k = 3" /> の場合に、パラメータの空間での分岐の様子を、具体的に調べます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (カスプ分岐の分岐集合)">
                <p>系 <InlineMath math="\dot x = \lambda_0+\lambda_1x-x^3" /> について、実の平衡点の個数は次で決まる。</p>
                <BlockMath math="\Delta = 4\lambda_1^3-27\lambda_0^2" />
                <p><InlineMath math="\Delta>0" /> のとき3つ、<InlineMath math="\Delta<0" /> のとき1つで、<InlineMath math="\Delta = 0" />（<InlineMath math="(\lambda_0,\lambda_1)\ne(0,0)" />）のとき、2つ（1つは重根）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>平衡点は <InlineMath math="p(x) = x^3-\lambda_1x-\lambda_0 = 0" /> の実根である。3次式の判別式は、<InlineMath math="-4(-\lambda_1)^3-27\lambda_0^2 = 4\lambda_1^3-27\lambda_0^2 = \Delta" /> で、<InlineMath math="\Delta>0" /> のとき3つの相異なる実根、<InlineMath math="\Delta<0" /> のとき1つの実根と1組の共役な複素根、<InlineMath math="\Delta = 0" /> のとき重根をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な分岐図を描いて、定理の内容を確かめます。</p>

            <ContentBox type="example" title="Example 5.4-3 (カスプの分岐図)">
                <p><InlineMath math="\Delta = 0" /> は、<InlineMath math="(\lambda_0,\lambda_1)" /> 平面上のカスプ（尖点）をもつ曲線 <InlineMath math="\lambda_0 = \pm2(\lambda_1/3)^{3/2}" />（<InlineMath math="\lambda_1\ge0" />）で、この曲線上でサドル・ノード分岐が起こる。2つの曲線は、原点で接し、<InlineMath math="\lambda_1>0" /> の側が、平衡点が3つの領域である。たとえば <InlineMath math="\lambda_1 = 3" /> では、<InlineMath math="\Delta = 108-27\lambda_0^2" /> より <InlineMath math="|\lambda_0|<2" /> で3つの平衡点があり、<InlineMath math="\lambda_0 = \pm2" /> がサドル・ノード分岐の値である。<InlineMath math="\lambda_0 = 0" /> の経路で <InlineMath math="\lambda_1" /> を変えると、<InlineMath math="\lambda_1 = 0" /> で熊手分岐が起こる。</p>
            </ContentBox>
            <p className="leading-relaxed">普遍開折は、分岐図の全体を見通すための道具です。</p>

            <ContentBox type="remark" title="普遍開折と高次元・高余次元の分岐">
                <p>余次元2の分岐点は、2パラメータ族の中で、孤立した点として現れます。カスプ分岐のほかに、2次元の系では、線形化が冪零行列（固有値 <InlineMath math="0" /> の重複）となるボグダノフ＝タケンス分岐が、余次元2の基本的な分岐です。その普遍開折は、<InlineMath math="\dot x = y,\ \dot y = \mu_1+\mu_2y+x^2\pm xy" /> という2パラメータ族で、サドル・ノード分岐の曲線、ホップ分岐の曲線、ホモクリニック分岐の曲線が、1点で出会います。ホモクリニック分岐は、第6章で扱います。このように、普遍開折は、パラメータ空間の中の分岐曲線の配置を決定します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>開折は、元の系を含むパラメータ族で、普遍開折は、任意の開折を誘導する族である（Definition 5.4-1、Definition 5.4-2）。</li>
                    <li><InlineMath math="x^k" /> の普遍開折は、<InlineMath math="(k-1)" /> パラメータの多項式族で、余次元は <InlineMath math="k-1" /> である（Theorem 5.4-1）。</li>
                    <li>カスプ分岐では、判別式の曲線が、サドル・ノード分岐の曲線を与える（Proposition 5.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
