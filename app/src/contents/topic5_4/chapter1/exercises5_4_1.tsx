import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_4_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="\mathbb{R}^3" /> の標準計量と標準的な向きで、ホッジのスター作用素 <InlineMath math="\star" /> を考える。<InlineMath math="\star (dx\wedge dz)" /> を求めよ。また、<InlineMath math="\alpha = 3\,dx - dz + 2\,dy\wedge dz" /> について、<InlineMath math="\star \alpha" /> を求めよ。（Definition 1.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\star dx = dy\wedge dz" />、<InlineMath math="\star dy = dz\wedge dx" />、<InlineMath math="\star dz = dx\wedge dy" />、<InlineMath math="\star (dy\wedge dz) = dx" />、<InlineMath math="\star (dz\wedge dx) = dy" />、<InlineMath math="\star (dx\wedge dy) = dz" /> である。<InlineMath math="dx\wedge dz = -dz\wedge dx" /> なので、次を得る。</p>
                        <BlockMath math="\star (dx\wedge dz) = -\star (dz\wedge dx) = -dy" />
                        <p>スター作用素は線形なので、<InlineMath math="\star \alpha" /> は次のようになる。</p>
                        <BlockMath math="\star \alpha = 3\,dy\wedge dz - dx\wedge dy + 2\,dx" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>平坦なトーラス <InlineMath math="T^2 = \mathbb{R}^2/(2\pi\mathbb{Z})^2" /> 上の 1 形式 <InlineMath math="\alpha = \sin x\,dy" /> について、<InlineMath math="\Delta_H\alpha" /> を求めよ。また、<InlineMath math="\alpha" /> が調和形式かどうかを、理由とともに答えよ。ここで、<InlineMath math="\Delta_H = d\delta + \delta d" /> は、ホッジ＝ラプラシアンである。（Theorem 1.2-1）</p>
                    <ExerciseSolution>
                        <p>平坦な空間では、ホッジ＝ラプラシアンは、成分ごとに <InlineMath math="-(\partial_x^2 + \partial_y^2)" /> を作用させるので、<InlineMath math="\Delta_H(f\,dy) = (-\Delta f)\,dy" /> である。<InlineMath math="f = \sin x" /> で、<InlineMath math="-\Delta f = \sin x" /> なので、次を得る。</p>
                        <BlockMath math="\Delta_H\alpha = \sin x\,dy = \alpha" />
                        <p><InlineMath math="\alpha \ne 0" /> なので、<InlineMath math="\Delta_H\alpha \ne 0" /> で、<InlineMath math="\alpha" /> は調和形式でない。実際、<InlineMath math="d\alpha = \cos x\,dx\wedge dy \ne 0" /> で、閉でもない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>円周 <InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> 上の 1 形式 <InlineMath math="\alpha = (1 + \cos x)\,dx" /> を、調和形式、完全形式、余完全形式の和に分解せよ。（Theorem 1.3-1）</p>
                    <ExerciseSolution>
                        <p>円周上の調和形式は、定数 <InlineMath math="c" /> により <InlineMath math="c\,dx" /> と書ける。<InlineMath math="\alpha" /> の平均は <InlineMath math="\displaystyle \dfrac{1}{2\pi}\displaystyle\int_0^{2\pi}(1 + \cos x)\,dx = 1" /> で、調和部分は <InlineMath math="dx" /> である。</p>
                        <p>残りの <InlineMath math="\cos x\,dx = d(\sin x)" /> は完全形式である。円周は 1 次元で、2 形式がないので、余完全形式の部分は <InlineMath math="0" /> である。したがって、次の分解を得る。</p>
                        <BlockMath math="\alpha = dx + d(\sin x) + 0" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>閉じた、連結で向きづけられた 5 次元多様体 <InlineMath math="M" /> について、ポアンカレ双対性から、ベッチ数が <InlineMath math="b_k = b_{5-k}" /> を満たす。オイラー数 <InlineMath math="\chi(M) = \sum(-1)^kb_k" /> が <InlineMath math="0" /> であることを示せ。また、<InlineMath math="b_1 = 2" />、<InlineMath math="b_2 = 3" /> のとき、すべてのベッチ数を求めよ。（Theorem 1.3-3、Corollary 1.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="b_0 = b_5" />、<InlineMath math="b_1 = b_4" />、<InlineMath math="b_2 = b_3" /> である。したがって、次のようになる。</p>
                        <BlockMath math="\chi(M) = (b_0 - b_5) - (b_1 - b_4) + (b_2 - b_3) = 0" />
                        <p><InlineMath math="M" /> は連結なので <InlineMath math="b_0 = 1" /> で、<InlineMath math="b_5 = 1" /> である。また、<InlineMath math="b_4 = b_1 = 2" />、<InlineMath math="b_3 = b_2 = 3" /> である。ベッチ数は、<InlineMath math="b_0, \dots, b_5 = 1, 2, 3, 3, 2, 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>単位球面 <InlineMath math="S^2" /> の高さ関数 <InlineMath math="z" />（<InlineMath math="\mathbb{R}^3" /> の第 3 座標の制限）について、ヴァイツェンベック公式 <InlineMath math="\Delta_H\alpha = \nabla^*\nabla\alpha + \mathrm{Ric}(\alpha)" /> を、1 形式 <InlineMath math="\alpha = dz" /> に対して確かめよ。ただし、<InlineMath math="\Delta_Hz = 2z" /> と、<InlineMath math="S^2" /> のリッチ曲率が <InlineMath math="\mathrm{Ric} = g" /> であることは認めてよい。（Theorem 1.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Delta_H" /> は <InlineMath math="d" /> と交換するので、<InlineMath math="\Delta_H(dz) = d(\Delta_Hz) = 2\,dz" /> である。球面上で、<InlineMath math="z" /> のヘッセ行列は <InlineMath math="\nabla^2z = -z\,g" /> である（<InlineMath math="z" /> は、固有値 <InlineMath math="2" /> の固有関数）。ヴァイツェンベック公式の右辺を計算するため、<InlineMath math="\nabla^*\nabla dz = -\mathrm{tr}\,\nabla^2(dz)" /> を求める。</p>
                        <p>成分で書くと、<InlineMath math="\nabla_j\nabla_kz = -z\,g_{jk}" /> で、<InlineMath math="g" /> は平行なので、<InlineMath math="(\nabla^*\nabla dz)_k = -g^{ij}\nabla_i\nabla_j\nabla_kz = g^{ij}\nabla_iz\,g_{jk} = \nabla_kz" /> である。よって、<InlineMath math="\nabla^*\nabla dz = dz" /> である。</p>
                        <p>右辺は、<InlineMath math="\nabla^*\nabla dz + \mathrm{Ric}(dz) = dz + dz = 2\,dz" /> で、左辺 <InlineMath math="\Delta_H(dz) = 2\,dz" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>平坦なトーラス <InlineMath math="T^2 = \mathbb{R}^2/(2\pi\mathbb{Z})^2" /> 上の閉形式 <InlineMath math="\alpha = 2\,dy + d(\sin x\cos y)" /> について、調和代表元 <InlineMath math="h" /> を求め、<InlineMath math="L^2" /> ノルムの 2 乗 <InlineMath math="\|\alpha\|^2" />、<InlineMath math="\|h\|^2" /> を計算して、<InlineMath math="\|\alpha\|^2 \ge \|h\|^2" /> を確かめよ。（Theorem 1.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha" /> は、定数係数の調和形式 <InlineMath math="2\,dy" /> と、完全形式 <InlineMath math="d(\sin x\cos y)" /> の和なので、調和代表元は <InlineMath math="h = 2\,dy" /> である。</p>
                        <p>面積は <InlineMath math="4\pi^2" /> で、<InlineMath math="|2\,dy|^2 = 4" /> なので、<InlineMath math="\|h\|^2 = 4\cdot4\pi^2 = 16\pi^2" /> である。完全形式の部分は <InlineMath math="d(\sin x\cos y) = \cos x\cos y\,dx - \sin x\sin y\,dy" /> で、次を得る。</p>
                        <BlockMath math="\|d(\sin x\cos y)\|^2 = \int\cos^2x\cos^2y + \int\sin^2x\sin^2y = \pi^2 + \pi^2 = 2\pi^2" />
                        <p>交差項は、<InlineMath math="\displaystyle\langle h, d(\sin x\cos y)\rangle_{L^2} = \int2\cdot(-\sin x\sin y) = 0" /> なので、<InlineMath math="\|\alpha\|^2 = 16\pi^2 + 2\pi^2 = 18\pi^2" /> である。したがって、<InlineMath math="\|\alpha\|^2 = 18\pi^2 \ge 16\pi^2 = \|h\|^2" /> で、等号は完全形式の部分が <InlineMath math="0" /> のときに限る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>積多様体 <InlineMath math="S^2\times S^1" />（<InlineMath math="S^2" /> は単位球面、<InlineMath math="S^1" /> は長さ <InlineMath math="2\pi" /> の円周で、積計量）で、1 形式 <InlineMath math="\theta = d\vartheta" />（<InlineMath math="\vartheta" /> は <InlineMath math="S^1" /> の座標）が調和であることを確かめ、このリッチ曲率が <InlineMath math="\mathrm{Ric}\ge0" /> を満たすが、<InlineMath math="\mathrm{Ric}>0" /> ではないことを示せ。この計量について、ボホナーの定理から何が分かるか。（Theorem 1.4-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d\theta = 0" /> で、<InlineMath math="\delta\theta = -\mathrm{div}\,\nabla\vartheta = 0" />（<InlineMath math="\vartheta" /> は円周の座標で、積計量の下で <InlineMath math="\nabla\vartheta" /> は平行）なので、<InlineMath math="\theta" /> は調和である。積計量のリッチ曲率は、<InlineMath math="S^2" /> 方向に <InlineMath math="1" />、<InlineMath math="S^1" /> 方向に <InlineMath math="0" /> であり、<InlineMath math="\mathrm{Ric}(\partial_\vartheta, \partial_\vartheta) = 0" /> なので、<InlineMath math="\mathrm{Ric}\ge0" /> だが、正定値ではない。</p>
                        <p>ボホナーの定理は、<InlineMath math="\mathrm{Ric}\ge0" /> なら調和 1 形式は平行であると主張する。実際、<InlineMath math="\nabla\theta = 0" /> で、これと整合する。他方、<InlineMath math="b_1(S^2\times S^1) = 1 \ne 0" /> なので、ボホナーの定理（<InlineMath math="\mathrm{Ric}>0" /> ならば <InlineMath math="b_1 = 0" />）から、<InlineMath math="S^2\times S^1" /> には、リッチ曲率が正の計量が存在しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>向きづけられた閉じた <InlineMath math="n" /> 次元リーマン多様体上で、<InlineMath math="k" /> 形式 <InlineMath math="\alpha" /> が調和ならば、<InlineMath math="(n-k)" /> 形式 <InlineMath math="\star \alpha" /> も調和であることを証明せよ。ただし、<InlineMath math="k" /> 形式上で、<InlineMath math="\delta = (-1)^{n(k+1)+1}\star d\star" /> であること、および <InlineMath math="\star\star = (-1)^{k(n-k)}" /> であることを用いてよい。また、調和は <InlineMath math="d\alpha = 0" /> かつ <InlineMath math="\delta\alpha = 0" /> と同値である（Theorem 1.2-1）。（Proposition 1.2-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha" /> を調和な <InlineMath math="k" /> 形式とする。<InlineMath math="d\alpha = 0" />、<InlineMath math="\delta\alpha = 0" /> である。<InlineMath math="\star" /> は、各点で線形同型なので、<InlineMath math="\delta\alpha = \pm\star d\star \alpha = 0" /> から、<InlineMath math="d(\star \alpha) = 0" /> を得る。</p>
                        <p>次に、<InlineMath math="(n-k)" /> 形式 <InlineMath math="\star \alpha" /> に対する <InlineMath math="\delta" /> を計算する。<InlineMath math="\delta(\star \alpha) = \pm\star d\star (\star \alpha) = \pm\star d\bigl((-1)^{k(n-k)}\alpha\bigr) = \pm(-1)^{k(n-k)}\star d\alpha = 0" /> である。</p>
                        <p>したがって、<InlineMath math="\star \alpha" /> は閉かつ余閉で、調和である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>向きづけられた閉じたリーマン多様体上で、3 つの空間 <InlineMath math="d\Omega^{k-1}" />（完全形式）、<InlineMath math="\delta\Omega^{k+1}" />（余完全形式）、<InlineMath math="\mathcal{H}^k" />（調和形式）が、<InlineMath math="L^2" /> 内積について互いに直交することを証明せよ。ただし、<InlineMath math="\delta" /> は <InlineMath math="d" /> の <InlineMath math="L^2" /> 内積に関する随伴作用素で、調和形式は <InlineMath math="d\alpha = 0" /> かつ <InlineMath math="\delta\alpha = 0" /> である形式とする。（Theorem 1.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\beta \in \Omega^{k-1}" />、<InlineMath math="\gamma \in \Omega^{k+1}" />、<InlineMath math="h \in \mathcal{H}^k" /> をとる。随伴性（<InlineMath math="(d\xi, \eta) = (\xi, \delta\eta)" />）を使う。</p>
                        <p>(1) <InlineMath math="(d\beta, \delta\gamma) = (dd\beta, \gamma) = 0" />（<InlineMath math="d^2 = 0" />）。</p>
                        <p>(2) <InlineMath math="(d\beta, h) = (\beta, \delta h) = 0" />（<InlineMath math="\delta h = 0" />）。</p>
                        <p>(3) <InlineMath math="(\delta\gamma, h) = (\gamma, dh) = 0" />（<InlineMath math="dh = 0" />）。</p>
                        <p>したがって、3 つの空間は、互いに直交する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>閉じた <InlineMath math="n" /> 次元リーマン多様体 <InlineMath math="(M, g)" /> が、<InlineMath math="\mathrm{Ric}\ge0" /> を満たすとする。ヴァイツェンベック公式 <InlineMath math="\Delta_H\alpha = \nabla^*\nabla\alpha + \mathrm{Ric}(\alpha)" /> を使って、調和 1 形式 <InlineMath math="\alpha" /> が平行であり、<InlineMath math="|\alpha|" /> が定数であることを示せ。さらに、第 1 ベッチ数が <InlineMath math="b_1(M)\le n" /> を満たすことを証明せよ。（Theorem 1.4-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha" /> を調和 1 形式とすると、<InlineMath math="\Delta_H\alpha = 0" /> なので、公式から次を得る。</p>
                        <BlockMath math="0 = \int_M\langle\Delta_H\alpha, \alpha\rangle = \int_M|\nabla\alpha|^2 + \int_M\mathrm{Ric}(\alpha, \alpha)" />
                        <p><InlineMath math="\mathrm{Ric}\ge0" /> なので、第 2 項は <InlineMath math="0" /> 以上で、<InlineMath math="\nabla\alpha = 0" /> と、<InlineMath math="\mathrm{Ric}(\alpha, \alpha) = 0" /> を得る。<InlineMath math="\alpha" /> は平行で、<InlineMath math="d|\alpha|^2 = 2\langle\nabla\alpha, \alpha\rangle = 0" /> なので、<InlineMath math="|\alpha|" /> は定数である。</p>
                        <p>点 <InlineMath math="p \in M" /> を固定して、線形写像 <InlineMath math="\mathcal{H}^1 \to T_p^*M" />、<InlineMath math="\alpha \mapsto \alpha_p" /> を考える。<InlineMath math="\alpha_p = 0" /> なら、<InlineMath math="|\alpha|" /> が定数なので <InlineMath math="|\alpha| \equiv 0" /> で、<InlineMath math="\alpha = 0" /> となり、この写像は単射である。したがって、<InlineMath math="b_1 = \dim\mathcal{H}^1 \le \dim T_p^*M = n" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
