import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_8_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>ポアンカレ写像の定義を述べ、周期軌道とポアンカレ写像の不動点の関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>周期軌道上の点 <InlineMath math="p" /> を通る横断面 <InlineMath math="\Sigma" /> をとり、<InlineMath math="p" /> の近くの点 <InlineMath math="x\in\Sigma" /> に対し、流れが <InlineMath math="\Sigma" /> に最初に戻る点を対応させる写像 <InlineMath math="P" /> を、ポアンカレ写像という（Theorem 6.1-1）。周期軌道は <InlineMath math="P" /> の不動点 <InlineMath math="p" /> に対応し、周期軌道の安定性は、不動点の安定性と一致する（Proposition 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>周期軌道の特性乗数の1つが、常に <InlineMath math="1" /> になる理由を述べよ。</p>
                    <ExerciseSolution>
                        <p>周期軌道上で、流れの方向のベクトル場 <InlineMath math="f(\gamma(t))" /> は、線形化方程式の周期解で、周期 <InlineMath math="T" /> ごとに自分自身に戻る。そのため、モノドロミー行列は固有値 <InlineMath math="1" /> をもち、固有ベクトルは <InlineMath math="f(p)" /> である（Theorem 6.2-2）。残りの乗数が、ポアンカレ写像の微分の固有値になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>ホモクリニック軌道とヘテロクリニック軌道の違いを述べよ。</p>
                    <ExerciseSolution>
                        <p>ホモクリニック軌道は、同じ鞍点 <InlineMath math="p" /> に <InlineMath math="t\to\pm\infty" /> の両方で収束する軌道で、<InlineMath math="W^s(p)\cap W^u(p)" /> の点を通る。ヘテロクリニック軌道は、<InlineMath math="t\to-\infty" /> で鞍点 <InlineMath math="p" /> に、<InlineMath math="t\to+\infty" /> で異なる鞍点 <InlineMath math="q" /> に収束する軌道で、<InlineMath math="W^u(p)\cap W^s(q)" /> の点を通る（Definition 6.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>極座標で <InlineMath math="\dot r = r(1-r^2),\ \dot\theta = 1" /> と表される系について、半直線 <InlineMath math="\{\theta = 0,\ r>0\}" /> を横断面としたポアンカレ写像 <InlineMath math="P(r_0)" /> を求め、周期軌道 <InlineMath math="r = 1" /> の特性乗数を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = r^{-2}" /> とおくと <InlineMath math="\dot u = -2r^{-3}\dot r = -2(u-1)" /> なので、<InlineMath math="u(t) = 1+(u_0-1)e^{-2t}" /> である。<InlineMath math="\theta" /> が <InlineMath math="0" /> から <InlineMath math="2\pi" /> まで動く時間は <InlineMath math="2\pi" /> で、次を得る。</p>
                        <BlockMath math="P(r_0) = \Bigl(1+(r_0^{-2}-1)e^{-4\pi}\Bigr)^{-1/2}" />
                        <p><InlineMath math="P(1) = 1" /> で、<InlineMath math="P'(1) = e^{-4\pi}" /> である。これが、周期軌道の自明でない特性乗数であり、<InlineMath math="e^{-4\pi}<1" /> なので、周期軌道は漸近安定である（Theorem 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="\dot x = x-y-x(x^2+y^2),\ \dot y = x+y-y(x^2+y^2)" /> の単位円 <InlineMath math="x^2+y^2 = 1" /> が周期軌道であることを確かめよ。さらに、平面上のベクトル場 <InlineMath math="f" /> の周期 <InlineMath math="T" /> の周期軌道 <InlineMath math="\gamma" /> の自明でない特性乗数は <InlineMath math="\displaystyle \rho = \exp\Bigl(\int_0^T \mathrm{div}\, f(\gamma(t))\, dt\Bigr)" /> で与えられること（Corollary 6.3-1）を用いて、<InlineMath math="\rho" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="r^2 = x^2+y^2" /> について <InlineMath math="r\dot r = x\dot x+y\dot y = r^2(1-r^2)" /> で、<InlineMath math="r = 1" /> では <InlineMath math="\dot r = 0" /> である。また <InlineMath math="x\dot y-y\dot x = r^2" /> なので <InlineMath math="\dot\theta = 1" /> で、周期 <InlineMath math="T = 2\pi" /> の周期軌道である。</p>
                        <p>発散は <InlineMath math="\operatorname{div}f = 2-4(x^2+y^2)" /> で、単位円上で <InlineMath math="-2" /> である。したがって、自明でない乗数は次で与えられる。</p>
                        <BlockMath math="\exp\Bigl(\int_0^{2\pi}(-2)\,dt\Bigr) = e^{-4\pi}" />
                        <p>これは、問題 6.4 の結果と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>平面上の系が、鞍点（固有値 <InlineMath math="-a < 0 < b" />）のホモクリニック軌道をもち、パラメータを動かすとこの軌道が横断的に壊れるとする。このとき、<InlineMath math="a\ne b" /> ならば、パラメータの片側で、<InlineMath math="\nu = a/b > 1" /> のとき軌道の近くに安定な周期軌道が、<InlineMath math="\nu < 1" /> ならば不安定な周期軌道が、ただ1つ生じる（Theorem 6.4-1）。鞍点の固有値が <InlineMath math="-2,\ 1" /> の場合と <InlineMath math="-1,\ 3" /> の場合について、生じる周期軌道の安定性を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\nu = a/b" /> を計算する。固有値 <InlineMath math="-2,\ 1" /> では <InlineMath math="\nu = 2>1" /> で、安定な周期軌道が生じる。固有値 <InlineMath math="-1,\ 3" /> では <InlineMath math="\nu = 1/3<1" /> で、不安定な周期軌道が生じる（Theorem 6.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>ホモクリニック分岐のモデル写像 <InlineMath math="P(\xi) = \mu + c\xi^\nu" />（<InlineMath math="\xi > 0" />）で <InlineMath math="\nu = 2,\ c = 1" /> とした写像 <InlineMath math="P(\xi) = \mu+\xi^2" />（Proposition 6.4-1）について、<InlineMath math="\mu = 2/9" /> のときの不動点をすべて求め、<InlineMath math="0" /> に近い方の不動点が吸引的であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>不動点は <InlineMath math="\xi^2-\xi+\mu = 0" />、すなわち <InlineMath math="\xi^2-\xi+2/9 = 0" /> の根で、<InlineMath math="(\xi-1/3)(\xi-2/3) = 0" /> より <InlineMath math="\xi = 1/3,\ 2/3" /> である。<InlineMath math="P'(\xi) = 2\xi" /> で、<InlineMath math="\xi = 1/3" /> では <InlineMath math="2/3<1" /> で吸引的、<InlineMath math="\xi = 2/3" /> では <InlineMath math="4/3>1" /> で反発的である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>微分同相写像 <InlineMath math="F" /> の不動点 <InlineMath math="p" /> に対し、<InlineMath math="W^s(p) = \{x : F^n(x)\to p\ (n\to\infty)\}" />、<InlineMath math="W^u(p) = \{x : F^{-n}(x)\to p\ (n\to\infty)\}" /> とする。<InlineMath math="q" /> が <InlineMath math="p" /> のホモクリニック点ならば、すべての整数 <InlineMath math="k" /> について、<InlineMath math="F^k(q)" /> もホモクリニック点であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q\in W^s(p)\cap W^u(p)" />、<InlineMath math="q\ne p" /> とする。整数 <InlineMath math="k" /> を固定する。<InlineMath math="n\to\infty" /> のとき、<InlineMath math="F^n(F^k q) = F^{n+k}(q)\to p" /> なので、<InlineMath math="F^k(q)\in W^s(p)" /> である。同様に、<InlineMath math="F^{-n}(F^kq) = F^{-(n-k)}(q)\to p" /> なので、<InlineMath math="F^k(q)\in W^u(p)" /> である。</p>
                        <p>また、<InlineMath math="F^k(q) = p" /> とすると、<InlineMath math="F(p) = p" /> と <InlineMath math="F" /> の単射性から <InlineMath math="q = F^{-k}(p) = p" /> となり、<InlineMath math="q\ne p" /> に反する。よって <InlineMath math="F^k(q)\ne p" /> で、<InlineMath math="F^k(q)" /> はホモクリニック点である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>系 <InlineMath math="\dot x = y,\ \dot y = x-x^2+\mu y" />（<InlineMath math="\mu\ne0" />）は、周期軌道をもたないことを証明せよ。ただし、<InlineMath math="H = y^2/2-x^2/2+x^3/3" /> とする（Example 6.4-2）。</p>
                    <ExerciseSolution>
                        <p>解に沿って、次が成り立つ。</p>
                        <BlockMath math="\dot H = y\dot y-x\dot x+x^2\dot x = y(x-x^2+\mu y)-xy+x^2y = \mu y^2" />
                        <p>周期 <InlineMath math="T" /> の周期軌道があったとする。<InlineMath math="H" /> は周期軌道上で同じ値に戻るので、次が成り立つ。</p>
                        <BlockMath math="0 = H(T)-H(0) = \mu\int_0^Ty(t)^2\,dt" />
                        <p>もし <InlineMath math="y\equiv0" /> なら、<InlineMath math="\dot x = y = 0" /> より <InlineMath math="x" /> も定数で、解は平衡点であり、周期軌道に反する。したがって、<InlineMath math="y" /> は連続で恒等的には <InlineMath math="0" /> でないので、<InlineMath math="\displaystyle \int_0^Ty^2\,dt>0" /> である。<InlineMath math="\mu\ne0" /> なので右辺は <InlineMath math="0" /> でなく、矛盾する。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>平面の単連結領域 <InlineMath math="D" /> で、ベクトル場 <InlineMath math="f = (f_1,f_2)" /> が <InlineMath math="C^1" /> 級で、<InlineMath math="D" /> 上で <InlineMath math="\operatorname{div}f>0" /> とする。このとき、<InlineMath math="\dot x = f(x)" /> は、<InlineMath math="D" /> に含まれる周期軌道をもたないことを証明せよ。ただし、グリーンの定理を用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> に含まれる周期軌道 <InlineMath math="\gamma" /> があったとする。<InlineMath math="\gamma" /> は単純閉曲線で、<InlineMath math="D" /> が単連結なので、<InlineMath math="\gamma" /> が囲む領域 <InlineMath math="G" /> は <InlineMath math="D" /> に含まれる。<InlineMath math="\gamma" /> を、時間 <InlineMath math="t\in[0,T]" /> で <InlineMath math="(x(t),y(t))" /> とパラメータ表示すると、<InlineMath math="\dot x = f_1,\ \dot y = f_2" /> である。グリーンの定理により、次が成り立つ。</p>
                        <BlockMath math="\iint_G\operatorname{div}f\,dx\,dy = \oint_\gamma(f_1\,dy-f_2\,dx)" />
                        <p>右辺は、<InlineMath math="\displaystyle \int_0^T(f_1\dot y-f_2\dot x)\,dt = \int_0^T(f_1f_2-f_2f_1)\,dt = 0" /> である。一方、左辺は <InlineMath math="\operatorname{div}f>0" /> が連続で <InlineMath math="G" /> が空でない開集合なので、正である。これは矛盾である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
