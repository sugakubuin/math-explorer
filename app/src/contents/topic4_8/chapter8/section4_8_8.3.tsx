import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PoincareRecurrence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">有限な測度を保存する系では、軌道は、出発した場所に、何度でも戻ってきます。これがポアンカレの再帰定理で、散逸（さんいつ）のない系の、非常に一般的な性質です。本節では、この定理を証明し、その帰結を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">再帰定理</h2>

            <p className="leading-relaxed">測度を保存する写像では、どの可測集合も、逆像をとっても測度が変わりません。<InlineMath math="A" /> の点のうち、二度と <InlineMath math="A" /> に戻らない点の集合を <InlineMath math="W" /> とすると、<InlineMath math="W" /> と、その逆像 <InlineMath math="f^{-1}(W), f^{-2}(W), \ldots" /> は互いに交わらず、測度はすべて等しくなります。全体の測度は有限なので、<InlineMath math="W" /> の測度は <InlineMath math="0" /> でなければなりません。これが、次の定理の証明の考え方です。</p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (ポアンカレの再帰定理)">
                <p><InlineMath math="(X,\mathcal{B},\mu)" /> を確率空間（有限測度でもよい）、<InlineMath math="f:X\to X" /> を <InlineMath math="\mu" /> を保存する可測写像とし、<InlineMath math="A" /> を可測集合とする。このとき、<InlineMath math="\mu" />-ほとんどすべての <InlineMath math="x\in A" /> について、次を満たす <InlineMath math="n\ge1" /> が無限個存在する。</p>
                <BlockMath math="f^n(x)\in A" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="E = \{x\in A : f^n(x)\notin A\ (\forall n\ge1)\}" /> の測度が <InlineMath math="0" /> であることを示す。<InlineMath math="n\ge0" /> について、集合 <InlineMath math="f^{-n}(E)" /> は、互いに素である。実際、<InlineMath math="m<n" /> で <InlineMath math="x\in f^{-m}(E)\cap f^{-n}(E)" /> とすると、<InlineMath math="f^m(x)\in E" /> で、<InlineMath math="f^{n-m}(f^m(x)) = f^n(x)\in E\subset A" /> となり、<InlineMath math="E" /> の定義に反する。</p>
                <p><InlineMath math="\mu(f^{-n}(E)) = \mu(E)" /> なので、次が成り立つ。</p>
                <BlockMath math="\sum_{n=0}^{N}\mu(E) = \mu\Bigl(\bigcup_{n=0}^Nf^{-n}(E)\Bigr)\le\mu(X)<\infty" />
                <p>これがすべての <InlineMath math="N" /> で成り立つので、<InlineMath math="\mu(E) = 0" /> である。</p>
                <p>次に、<InlineMath math="\displaystyle N_0 = \bigcup_{k\ge0}f^{-k}(E)" /> とおくと、<InlineMath math="\mu(N_0) = 0" /> である。<InlineMath math="x\in A\setminus N_0" /> をとる。<InlineMath math="x\notin E" /> なので、ある <InlineMath math="n_1\ge1" /> が存在して <InlineMath math="f^{n_1}(x)\in A" /> となる。<InlineMath math="f^{n_1}(x)\in A" /> かつ <InlineMath math="f^{n_1}(x)\notin E" />（<InlineMath math="x\notin f^{-n_1}(E)" /> による）なので、同様に <InlineMath math="n_2\ge1" /> が存在して <InlineMath math="f^{n_1+n_2}(x)\in A" /> となる。これを繰り返すと、<InlineMath math="A" /> への帰還が、無限回起こる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">再帰定理の例を見ます。</p>

            <ContentBox type="example" title="Example 8.3-1 (回転とエネルギー面)">
                <p>円周上の回転 <InlineMath math="R_\alpha" /> は、ルベーグ測度を保存するので、区間 <InlineMath math="A" /> からほとんどすべての点が <InlineMath math="A" /> に無限回戻る（実際には、すべての点が戻る）。また、ハミルトン系の流れは、エネルギー面が有界ならば、リウヴィルの定理（Corollary 8.1-1）により、その上の有限な測度を保存するので、ほとんどすべての点が、無限回、元の近くに戻ってくる。</p>
            </ContentBox>
            <p className="leading-relaxed">軌道が、自分自身の近くに戻るという性質を、次のように定式化します。</p>

            <ContentBox type="definition" title="Definition 8.3-1 (再帰点)">
                <p>点 <InlineMath math="x" /> が<b>再帰的（recurrent）</b>であるとは、<InlineMath math="x" /> がその <InlineMath math="\omega" /> 極限集合 <InlineMath math="\omega(x)" /> に属すること、すなわち、<InlineMath math="x" /> の任意の近傍に、<InlineMath math="f^n(x)" /> が無限個の <InlineMath math="n" /> について入ることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-2 (再帰点の例)">
                <p>周期点は、軌道が自分自身に戻るので再帰的である。無理数回転 <InlineMath math="R_\alpha" /> では、<InlineMath math="\omega(x) = S^1" /> なので、すべての点が再帰的である。一方、<InlineMath math="\dot x = x^2" /> の流れ（実数直線上）では、<InlineMath math="x>0" /> の点は <InlineMath math="+\infty" /> へ発散し、再帰的でない。</p>
            </ContentBox>

            <p className="leading-relaxed">再帰定理から、次の系が得られます。</p>

            <ContentBox type="corollary" title="Corollary 8.3-1 (ほとんどすべての点は再帰的)">
                <p><InlineMath math="X" /> を可算な基をもつ距離空間とし、<InlineMath math="\mu" /> をボレル確率測度（有限測度でもよい）、<InlineMath math="f" /> を <InlineMath math="\mu" /> を保存する可測写像とする。このとき、<InlineMath math="\mu" />-ほとんどすべての点は、再帰的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可算な基 <InlineMath math="\{U_i\}" /> をとる。各 <InlineMath math="i" /> について、Theorem 8.3-1 により、<InlineMath math="U_i" /> の点のうち、<InlineMath math="U_i" /> へ無限回戻らないものの集合 <InlineMath math="N_i" /> は、測度 <InlineMath math="0" /> である。<InlineMath math="\displaystyle N = \bigcup_iN_i" /> は測度 <InlineMath math="0" /> で、<InlineMath math="x\notin N" /> を任意にとる。<InlineMath math="x" /> の任意の近傍は、<InlineMath math="x\in U_i" /> となる <InlineMath math="U_i" /> を含み、<InlineMath math="x\notin N_i" /> から、<InlineMath math="f^n(x)\in U_i" /> となる <InlineMath math="n" /> が無限個ある。したがって、<InlineMath math="x" /> は再帰的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">再帰時間と散逸</h2>
            <p className="leading-relaxed">再帰定理は、戻ってくることを保証しますが、戻るまでの時間については、何も述べません。エルゴード的な場合には、平均の再帰時間が分かります。</p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (カッツの補題)">
                <p><InlineMath math="f" /> が <InlineMath math="\mu" /> に関してエルゴード的で、<InlineMath math="\mu(A)>0" /> とする。<InlineMath math="A" /> への最初の帰還時刻を <InlineMath math="n_A(x) = \min\{n\ge1 : f^n(x)\in A\}" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\int_An_A\,d\mu = 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="A_j = \{x\in A : n_A(x)>j\}" /> とおき、<InlineMath math="f^j(A_j)" />（<InlineMath math="j\ge0" />）を考える。これらは互いに素で、<InlineMath math="A" /> を出発点とする軌道が、<InlineMath math="A" /> に戻るまでに通る点の全体をなす。エルゴード性から、その和集合は、ほとんどすべての点を含む。<InlineMath math="f^j" /> は <InlineMath math="A_j" /> 上で単射で、測度を保つので、<InlineMath math="\mu(f^j(A_j)) = \mu(A_j)" /> である。したがって、<InlineMath math="\displaystyle 1 = \sum_{j\ge0}\mu(n_A>j) = \int_An_A\,d\mu" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">カッツの補題を、2倍写像で確かめます。</p>

            <ContentBox type="example" title="Example 8.3-3 (カッツの補題の例)">
                <p>2倍写像 <InlineMath math="T" /> で <InlineMath math="A = [0,1/2)" /> とする。<InlineMath math="T" /> はエルゴード的で、<InlineMath math="\mu(A) = 1/2" /> である。<InlineMath math="A" /> からの平均の帰還時間は、<InlineMath math="\displaystyle \int_An_A\,dm/\mu(A) = 1/\mu(A) = 2" /> である。2進展開で、最初の桁が <InlineMath math="0" /> の数が、次に <InlineMath math="0" /> の桁が現れるまでの平均の長さが2、ということと一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">再帰定理は、有限測度の仮定が本質的です。</p>

            <ContentBox type="remark" title="再帰定理の仮定と解釈">
                <p>有限測度の仮定は、除けません。たとえば、並進 <InlineMath math="x\mapsto x+1" /> は、<InlineMath math="\mathbb{R}" /> 上のルベーグ測度を保存しますが、どの点も再帰しません。また、散逸のある系（体積が縮む系）は、体積が縮み、測度が保存されないので、再帰定理が使えません。アトラクターの近くでは、軌道は、アトラクターに引き込まれて、元の点には、戻りません。物理的には、再帰定理は、孤立した力学系が、初期状態の近くに、何度でも戻ることを意味しますが、その再帰時間は、系の自由度が増えると、天文学的に長くなります（ツェルメロの逆説に対する答え）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限測度を保存する系では、ほとんどすべての点が、出発した集合に無限回戻る（Theorem 8.3-1）。</li>
                    <li>したがって、ほとんどすべての点は再帰的である（Definition 8.3-1、Corollary 8.3-1）。</li>
                    <li>エルゴード的な系では、平均の帰還時間は集合の測度の逆数である（Proposition 8.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
