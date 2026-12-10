import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_8_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>力学系の定義と、2つの写像が位相共役であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>力学系は、連続写像 <InlineMath math="\varphi : T\times X\to X" /> で、<InlineMath math="\varphi^0 = \mathrm{id}_X" /> と <InlineMath math="\varphi^{s+t} = \varphi^s\circ\varphi^t" /> を満たすものである（Definition 1.1-1）。写像 <InlineMath math="f : X\to X" /> と <InlineMath math="g : Y\to Y" /> が位相共役であるとは、同相写像 <InlineMath math="h : X\to Y" /> で <InlineMath math="h\circ f = g\circ h" /> を満たすものがあることをいう（Definition 1.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p><InlineMath math="\omega" /> 極限集合の定義と、コンパクト距離空間上での基本性質を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \omega(x) = \bigcap_{s\ge0}\overline{\{\varphi^t(x) : t\ge s\}}" /> である（Definition 1.3-2）。コンパクト距離空間上では空でないコンパクトな不変集合で、連続時間では連結である（Proposition 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>位相的推移性と位相的混合性の定義を述べ、その違いを説明せよ。</p>
                    <ExerciseSolution>
                        <p>推移性は、任意の空でない開集合 <InlineMath math="U,V" /> に対し、ある <InlineMath math="n\ge1" /> で <InlineMath math="f^n(U)\cap V\ne\emptyset" /> となることである（Definition 1.4-1）。混合性は、ある <InlineMath math="N" /> があって、すべての <InlineMath math="n\ge N" /> で同じことが成り立つことである（Definition 1.4-2）。混合性は、推移性より真に強い。無理数回転は推移的だが混合的でない（Proposition 1.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="f(x) = x^2" /> を <InlineMath math="\mathbb{R}" /> 上の写像とみて、固定点とその吸引・反発の別、および <InlineMath math="0" /> の吸引域を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^2 = x" /> より固定点は <InlineMath math="0" /> と <InlineMath math="1" /> である。<InlineMath math="f'(x) = 2x" /> より <InlineMath math="f'(0) = 0" />、<InlineMath math="f'(1) = 2" /> で、<InlineMath math="0" /> は吸引的、<InlineMath math="1" /> は反発的である（Proposition 1.2-3）。<InlineMath math="|x|<1" /> のとき <InlineMath math="f^n(x) = x^{2^n}\to0" /> で、<InlineMath math="|x|>1" /> のとき <InlineMath math="f^n(x)\to\infty" />、<InlineMath math="x = \pm1" /> のとき <InlineMath math="f^n(x) = 1" /> である。よって <InlineMath math="0" /> の吸引域は <InlineMath math="(-1,1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>写像 <InlineMath math="f(x) = 3x \bmod 1" /> について、<InlineMath math="f^n" /> の固定点の個数と、最小周期が <InlineMath math="2" /> の周期点の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^n(x) = 3^nx \bmod 1" /> なので、<InlineMath math="f^n(x) = x" /> は <InlineMath math="(3^n-1)x\in\mathbb{Z}" /> と同値で、<InlineMath math="S^1" /> 内の解は <InlineMath math="3^n-1" /> 個である（Example 1.2-1 と同様）。<InlineMath math="n = 1" /> では <InlineMath math="2" /> 個（<InlineMath math="x = 0,\ 1/2" />）で、<InlineMath math="n = 2" /> では <InlineMath math="8" /> 個である。最小周期 <InlineMath math="2" /> の点は、<InlineMath math="f^2" /> の固定点から <InlineMath math="f" /> の固定点を除いた <InlineMath math="8-2 = 6" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>流れ <InlineMath math="\dot x = x(1-x)" /> について、<InlineMath math="x_0\ge0" /> のとき <InlineMath math="\omega(x_0)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_0 = 0" /> のときは平衡点なので <InlineMath math="\omega(0) = \{0\}" /> である。<InlineMath math="0<x_0<1" /> では、Example 1.1-2 の解の式より <InlineMath math="\varphi^t(x_0)\to1" />（<InlineMath math="t\to\infty" />）である。<InlineMath math="x_0>1" /> でも、<InlineMath math="\dot x<0" /> かつ解は <InlineMath math="1" /> 以上で単調減少して下に有界なので、極限は平衡点 <InlineMath math="1" /> である。よって <InlineMath math="x_0>0" /> のとき <InlineMath math="\omega(x_0) = \{1\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>流れ <InlineMath math="\dot x = y,\ \dot y = -x" /> の、時間 <InlineMath math="2\pi/3" /> 写像 <InlineMath math="f" /> を求めよ。原点以外の点の <InlineMath math="f" /> による軌道は何個の点からなるか。</p>
                    <ExerciseSolution>
                        <p>Example 1.2-2 より、<InlineMath math="\varphi^t" /> は角度 <InlineMath math="t" /> の（時計回りの）回転で、<InlineMath math="f" /> は角度 <InlineMath math="2\pi/3" /> の回転である。<InlineMath math="f^3 = \varphi^{2\pi} = \mathrm{id}" /> で、<InlineMath math="f" /> と <InlineMath math="f^2" /> は原点以外に固定点をもたないので、原点以外の点の軌道は3点からなる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="f : X\to X" /> と <InlineMath math="g : Y\to Y" /> が同相写像 <InlineMath math="h" /> によって位相共役であるとき、<InlineMath math="h" /> は <InlineMath math="f" /> の周期 <InlineMath math="n" /> の周期点を、<InlineMath math="g" /> の周期 <InlineMath math="n" /> の周期点に（最小周期を保って）写すことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>共役の関係を繰り返し使うと <InlineMath math="h\circ f^k = g^k\circ h" /> が成り立つ。<InlineMath math="p" /> が <InlineMath math="f" /> の最小周期 <InlineMath math="n" /> の周期点とする。</p>
                        <BlockMath math="g^n(h(p)) = h(f^n(p)) = h(p)" />
                        <p>より、<InlineMath math="h(p)" /> は <InlineMath math="g^n" /> の固定点である。ある <InlineMath math="0<k<n" /> について <InlineMath math="g^k(h(p)) = h(p)" /> とすると、<InlineMath math="h(f^k(p)) = h(p)" /> で、<InlineMath math="h" /> の単射性から <InlineMath math="f^k(p) = p" /> となり最小性に反する。よって <InlineMath math="h(p)" /> の最小周期は <InlineMath math="n" /> である。<InlineMath math="h^{-1}" /> についても同様なので、<InlineMath math="h" /> は <InlineMath math="\mathrm{Per}_n(f)" /> から <InlineMath math="\mathrm{Per}_n(g)" /> への全単射を与える。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="X" /> をコンパクト距離空間、<InlineMath math="f : X\to X" /> を位相的推移的な連続写像とする。このとき <InlineMath math="f(X) = X" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>空でない開集合 <InlineMath math="V" /> を任意にとる。推移性（<InlineMath math="U = X" />）より、ある <InlineMath math="n\ge1" /> で <InlineMath math="f^n(X)\cap V\ne\emptyset" /> である。よって <InlineMath math="f^n(X)" /> は <InlineMath math="X" /> で稠密である。<InlineMath math="X" /> がコンパクトで <InlineMath math="f^n" /> が連続なので、<InlineMath math="f^n(X)" /> はコンパクトで閉集合であり、<InlineMath math="f^n(X) = X" /> となる。</p>
                        <p>したがって <InlineMath math="X = f^n(X) = f(f^{n-1}(X))\subset f(X)\subset X" /> より、<InlineMath math="f(X) = X" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="X" /> をコンパクト距離空間上の力学系とする。<InlineMath math="y\in\omega(x)" /> ならば <InlineMath math="\omega(y)\subset\omega(x)" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega(x)" /> は閉集合で、各 <InlineMath math="\varphi^t(\omega(x)) = \omega(x)" /> を満たす（Proposition 1.3-1）。<InlineMath math="y\in\omega(x)" /> より、すべての <InlineMath math="t\ge0" /> で <InlineMath math="\varphi^t(y)\in\omega(x)" /> であり、<InlineMath math="\{\varphi^t(y) : t\ge s\}\subset\omega(x)" /> である。<InlineMath math="\omega(x)" /> が閉集合なので、その閉包も <InlineMath math="\omega(x)" /> に含まれる。したがって</p>
                        <BlockMath math="\omega(y) = \bigcap_{s\ge0}\overline{\{\varphi^t(y) : t\ge s\}}\subset\omega(x)" />
                        <p>である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
