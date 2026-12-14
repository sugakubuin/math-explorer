import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4157 } from '../figures/Figures';

export default function Content4_15_4_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">大きな対称群の表現を、1つ小さな対称群に制限すると、どう分解するでしょうか。答えは非常に単純で、ヤング図形から箱を1つ取り除いた図形が、ちょうど1回ずつ現れます。この規則を分岐則といいます。帰納的に表現を調べる強力な手段になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制限の分解</h2>

            <p className="leading-relaxed"><InlineMath math="S_{n-1}" /> は、<InlineMath math="n" /> を固定する置換の群とみなします。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (制限の分岐則)">
                <p><InlineMath math="\lambda \vdash n" /> に対し、次が成り立つ。</p>
                <BlockMath math="\mathrm{Res}_{S_{n-1}} S^{\lambda} \cong \bigoplus_{\mu} S^{\mu}" />
                <p className="mt-2">ここで <InlineMath math="\mu" /> は、<InlineMath math="\lambda" /> から角の箱を1つ除いて得られる分割の全体を動く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>除ける箱のある行を <InlineMath math="r_1 < \cdots < r_m" />、対応する図形を <InlineMath math="\mu^{(i)}" /> とする。<InlineMath math="n" /> が第 <InlineMath math="r_i" /> 行以上にあるタブロイドの張る空間と <InlineMath math="S^{\lambda}" /> の共通部分を <InlineMath math="V_i" /> とすると、<InlineMath math="V_i" /> は <InlineMath math="S_{n-1}" /> で不変で、<InlineMath math="V_0 = 0 \subset V_1 \subset \cdots" /> である。</p>
                <p className="mt-2"><InlineMath math="n" /> が第 <InlineMath math="r_i" /> 行にあるタブロイドから <InlineMath math="n" /> を取り除き、他のタブロイドを <InlineMath math="0" /> に移す <InlineMath math="S_{n-1}" />-準同型を <InlineMath math="\theta_i : M^{\lambda} \to M^{\mu^{(i)}}" /> とする。標準盤 <InlineMath math="T" /> で <InlineMath math="n" /> が第 <InlineMath math="r_j" /> 行にあるとする。<InlineMath math="n" /> は列の一番下にあるので、<InlineMath math="C_T" /> の元は <InlineMath math="n" /> を上の行にしか移さない。よって <InlineMath math="e_T \in V_j" /> であり、<InlineMath math="j = i" /> なら <InlineMath math="\theta_i(e_T) = e_{T - n}" /> である。したがって <InlineMath math="\theta_i(V_i) \supset S^{\mu^{(i)}}" /> である。また <InlineMath math="V_{i-1}" /> は <InlineMath math="\ker \theta_i" /> に含まれる。</p>
                <p className="mt-2">よって <InlineMath math="\dim V_i / V_{i-1} \geq f^{\mu^{(i)}}" /> である。一方、標準盤は <InlineMath math="n" /> の位置で分類できるので <InlineMath math="\displaystyle \sum_i f^{\mu^{(i)}} = f^{\lambda}" /> であり、<InlineMath math="V_m = S^{\lambda}" /> である。次元を比べるとすべて等号で、<InlineMath math="V_i / V_{i-1} \cong S^{\mu^{(i)}}" /> となる。マシュケの定理により直和になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の要点は、制限した表現を、数 <InlineMath math="n" /> が盤のどの行にあるかによって段階に分けることです。段階ごとの商が、1つ小さい図形のスペヒト加群になります。小さい例で確認します。</p>

            <ContentBox type="example" title="Example 4.4-1 (形が3と2の制限)">
                <p><InlineMath math="(3,2)" /> から除ける角は2つで、<InlineMath math="(2,2)" /> と <InlineMath math="(3,1)" /> が得られる。よって</p>
                <BlockMath math="\mathrm{Res}\, S^{(3,2)} \cong S^{(2,2)} \oplus S^{(3,1)}" />
                <p className="mt-2">である。次元は <InlineMath math="5 = 2 + 3" /> で合っている。</p>
            </ContentBox>

            <p className="leading-relaxed">制限の分解は重複がない、つまり各成分が1回だけ現れます。誘導の分解は、相互律から直ちに得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">誘導の分解とヤングの格子</h2>

            <ContentBox type="theorem" title="Theorem 4.4-2 (誘導の分岐則)">
                <p><InlineMath math="\mu \vdash n-1" /> に対し、次が成り立つ。</p>
                <BlockMath math="\mathrm{Ind}^{S_n}_{S_{n-1}} S^{\mu} \cong \bigoplus_{\lambda} S^{\lambda}" />
                <p className="mt-2">ここで <InlineMath math="\lambda" /> は、<InlineMath math="\mu" /> に箱を1つ加えて得られる分割の全体を動く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 3.2-1 により、<InlineMath math="S^{\lambda}" /> の重複度は <InlineMath math="\mathrm{Res}\, S^{\lambda}" /> の中の <InlineMath math="S^{\mu}" /> の重複度に等しい。Theorem 4.4-1 により、これは <InlineMath math="\mu" /> が <InlineMath math="\lambda" /> から箱を1つ除いて得られるとき <InlineMath math="1" />、そうでないとき <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">制限が「箱を除く」なら、誘導は「箱を加える」操作です。2つは相互律によって裏表の関係にあります。次元で検算します。</p>

            <ContentBox type="example" title="Example 4.4-2 (誘導の確認)">
                <p><InlineMath math="\mu = (2,1)" /> に箱を加えると <InlineMath math="(3,1)" />、<InlineMath math="(2,2)" />、<InlineMath math="(2,1,1)" /> である。次元は <InlineMath math="3 + 2 + 3 = 8" /> で、<InlineMath math="\dim \mathrm{Ind}\, S^{(2,1)} = 4 \cdot 2 = 8" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの分岐則は、分割全体の間の関係としてまとめて表せます。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (ヤングの格子)">
                <p>すべての分割を頂点とし、<InlineMath math="\mu" /> に箱を1つ加えて <InlineMath math="\lambda" /> になるとき、<InlineMath math="\mu" /> と <InlineMath math="\lambda" /> を辺で結んだグラフを<b>ヤングの格子</b>（Young lattice）という。</p>
            </ContentBox>

            <p className="leading-relaxed">格子という言葉は、2つの図形の和集合と共通部分がまた図形になることに由来します。頂点を箱の個数で段に分けると、辺は隣り合う段の間だけにあります。</p>

            <ContentBox type="example" title="Example 4.4-3 (4次までの格子と標準盤)">
                <p>空の分割から <InlineMath math="(2,2)" /> に至る上向きの道は、<InlineMath math="(1), (2), (2,1), (2,2)" /> と <InlineMath math="(1), (1,1), (2,1), (2,2)" /> の2つである。<InlineMath math="\dim S^{(2,2)} = 2" /> と一致する。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>ヤングの格子の4次まで。辺は箱を1つ加える操作を表し、各頂点の数は次元である。</>}>
                <Fig4157 />
            </Figure>

            <p className="leading-relaxed">格子の上の道と次元の一致は、分岐則を繰り返し使った結果です。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (道の個数と次元)">
                <p><InlineMath math="\dim S^{\lambda}" /> は、ヤングの格子で空の分割から <InlineMath math="\lambda" /> に至る上向きの道の個数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.4-1 の次元をとると <InlineMath math="\displaystyle \dim S^{\lambda} = \sum_{\mu} \dim S^{\mu}" />（<InlineMath math="\mu" /> は <InlineMath math="\lambda" /> の1つ下の頂点）である。道の個数も同じ漸化式を満たし、空の分割では両方 <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この対応で、標準盤は道そのものです。表現論の次元と、組合せ論の数え上げが、完全に一致しています。</p>

            <p className="leading-relaxed">同じ考え方で、次元の間の漸化式がいくつも得られます。</p>

            <ContentBox type="example" title="Example 4.4-4 (鉤型の次元の漸化式)">
                <p><InlineMath math="\lambda = (n-k, 1^k)" /> から角を除くと、<InlineMath math="(n-k-1, 1^k)" /> と <InlineMath math="(n-k, 1^{k-1})" /> が得られる。次元をとると</p>
                <BlockMath math="\binom{n-1}{k} = \binom{n-2}{k} + \binom{n-2}{k-1}" />
                <p className="mt-2">となり、二項係数の漸化式である。</p>
            </ContentBox>

            <p className="leading-relaxed">分岐則は、重複がないという性質のおかげで、表現を下の段の表現に分けて追跡するのに役立ちます。次の章では、有限群の表現論を、群そのものの構造や解析に応用します。</p>

            <ContentBox type="remark" title="ゲルファント＝ツェトリン基底">
                <p><InlineMath math="S_1 \subset S_2 \subset \cdots \subset S_n" /> の制限はすべて重複がないので、各段の分解を順にたどると、<InlineMath math="S^{\lambda}" /> の基底が定数倍を除いて一意に定まります。この基底は道で番号が付き、ヤングの直交表現を与えます。ユニタリ群や直交群の表現論にも、同じ考え方があります。</p>
            </ContentBox>

            <p className="leading-relaxed">分岐則は、指標の値を帰納的に求める方法の土台にもなります。大きな対称群の情報を、小さな対称群の情報から組み立てるという考え方は、表現の列を扱う研究の中心にあります。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{Res}\, S^{\lambda}" /> は、角を1つ除いた図形の直和である（重複はない）。</li>
                    <li><InlineMath math="\mathrm{Ind}\, S^{\mu}" /> は、箱を1つ加えた図形の直和である。</li>
                    <li>ヤングの格子の道の個数は、次元に等しい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
